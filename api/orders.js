import { randomUUID } from 'node:crypto';
import { google } from 'googleapis';

const products = {
  'raw-kathal': { name: 'Fresh Raw Kathal', pricePerKg: 160 },
  'ripe-kathal': { name: 'Fresh Ripe Kathal', pricePerKg: 200 },
};
const packGrams = { '250 g': 250, '500 g': 500, '1 kg': 1000, '2 kg': 2000 };
const maxLength = { customerName: 100, contactNumber: 30, deliveryAddress: 1000, customerMessage: 1000 };

function sendJson(res, status, body) {
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = process.env;
  if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
    console.error('Google Sheets environment variables are not configured.');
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
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: 'Orders!B:L',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [[
          orderDate,
          orderId,
          submittedAt,
          customerName,
          contactNumber,
          product.name,
          packSize,
          `₹${totalPrice}`,
          deliveryAddress,
          customerMessage,
          'New',
        ]],
      },
    });

    return sendJson(res, 201, { orderId, submittedAt });
  } catch (error) {
    console.error('Failed to append order to Google Sheets:', error);
    return sendJson(res, 500, { error: 'We could not save your order. Please try again.' });
  }
}