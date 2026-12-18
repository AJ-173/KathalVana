import { randomUUID } from 'node:crypto';
import { MongoClient } from 'mongodb';

const products = {
  'raw-kathal': { name: 'Fresh Raw Kathal', pricePerKg: 160 },
  'ripe-kathal': { name: 'Fresh Ripe Kathal', pricePerKg: 200 },
};
const packGrams = { '250 g': 250, '500 g': 500, '1 kg': 1000, '2 kg': 2000 };
const maxLength = { customerName: 100, contactNumber: 30, deliveryAddress: 1000, customerMessage: 1000 };
const globalForMongo = globalThis;

function getMongoClient(uri) {
  if (!globalForMongo.mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo.mongoClientPromise = client.connect().catch((error) => {
      globalForMongo.mongoClientPromise = null;
      throw error;
    });
  }
  return globalForMongo.mongoClientPromise;
}

async function allocateOrderNumber(counters) {
  try {
    const result = await counters.findOneAndUpdate(
      { _id: 'orders' },
      { $inc: { sequence: 1 } },
      { upsert: true, returnDocument: 'after' }
    );
    return result?.sequence ?? result?.value?.sequence;
  } catch (error) {
    // Two first requests can race to upsert the unique counter document.
    if (error?.code !== 11000) throw error;
    const result = await counters.findOneAndUpdate(
      { _id: 'orders' },
      { $inc: { sequence: 1 } },
      { returnDocument: 'after' }
    );
    return result?.sequence ?? result?.value?.sequence;
  }
}

function sendJson(res, status, body) {
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const { MONGODB_URI, MONGODB_DB_NAME } = process.env;
  if (!MONGODB_URI || !MONGODB_DB_NAME) {
    console.error('MongoDB environment variables are not configured.');
    return sendJson(res, 500, { error: 'Order submission is temporarily unavailable.' });
  }

  let body = req.body;
  try {
    if (typeof body === 'string') body = JSON.parse(body);
  } catch {
    return sendJson(res, 400, { error: 'Invalid order data.' });
  }

  const customerName = typeof body?.customerName === 'string' ? body.customerName.trim() : '';
  const contactNumber = typeof body?.contactNumber === 'string' ? body.contactNumber.trim() : '';
  const deliveryAddress = typeof body?.deliveryAddress === 'string' ? body.deliveryAddress.trim() : '';
  const customerMessage = typeof body?.customerMessage === 'string' ? body.customerMessage.trim() : '';
  const product = Object.hasOwn(products, body?.productId) ? products[body.productId] : null;
  const packSize = body?.packSize;

  if (
    !product || !Object.hasOwn(packGrams, packSize) ||
    customerName.length < 2 || customerName.length > maxLength.customerName ||
    !/^[+\d\s()-]{10,30}$/.test(contactNumber) ||
    deliveryAddress.length < 10 || deliveryAddress.length > maxLength.deliveryAddress ||
    customerMessage.length > maxLength.customerMessage
  ) {
    return sendJson(res, 400, { error: 'Please check the order details and try again.' });
  }

  const orderId = randomUUID();
  const now = new Date();
  const submittedAt = now.toISOString();
  const orderDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  const totalPrice = Math.round((product.pricePerKg * packGrams[packSize]) / 1000);

  try {
    const client = await getMongoClient(MONGODB_URI);
    const db = client.db(MONGODB_DB_NAME);
    const srNo = await allocateOrderNumber(db.collection('counters'));
    if (!Number.isSafeInteger(srNo) || srNo < 1) {
      throw new Error('Could not allocate a valid order sequence number.');
    }

    await db.collection('orders').insertOne({
      srNo,
      orderDate,
      orderId,
      submittedAt,
      customerName,
      phone: contactNumber,
      product: product.name,
      packSize,
      price: totalPrice,
      deliveryAddress,
      notes: customerMessage,
      status: 'New',
    });

    return sendJson(res, 201, { orderId, submittedAt, srNo });
  } catch (error) {
    console.error('Failed to save order to MongoDB:', error);
    return sendJson(res, 500, { error: 'We could not save your order. Please try again.' });
  }
}