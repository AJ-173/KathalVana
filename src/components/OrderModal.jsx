import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteConfig, calculatePrice, formatPrice } from '../config/siteConfig';
import { validateOrder, hideBrokenImage } from '../utils/validation';
import orderService from '../services/orderService';
import useModalA11y from '../utils/useModalA11y';

const { products, orderPackSizes, orderModal } = siteConfig;
const emptyForm = (productId, size) => ({ productId, size, name: '', phone: '', address: '', message: '' });

export default function OrderModal({ open, preset, onClose }) {
  const ref = useRef(null);
  const [form, setForm] = useState(emptyForm(products.items[0].id, orderPackSizes[0]));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [submitted, setSubmitted] = useState(null);

  useModalA11y(open, onClose, ref);

  // Reset the form each time the modal opens, applying any product/size preset.
  useEffect(() => {
    if (!open) return;
    const productId = preset?.productId || products.items[0].id;
    const size = orderPackSizes.includes(preset?.size) ? preset.size : orderPackSizes[0];
    setForm(emptyForm(productId, size));
    setErrors({});
    setStatus('idle');
    setSubmitted(null);
  }, [open, preset]);

  const product = products.items.find((p) => p.id === form.productId) || products.items[0];
  const total = calculatePrice(product.pricePerKg, form.size);
  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const chooseProduct = (id) =>
    setForm((f) => ({ ...f, productId: id, size: orderPackSizes.includes(f.size) ? f.size : orderPackSizes[0] }));

  const handleSubmit = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      if (status === 'submitting') return;
      const found = validateOrder(form);
      setErrors(found);
      if (Object.keys(found).length) return;

      const orderData = {
        customerName: form.name.trim(),
        contactNumber: form.phone.trim(),
        productId: product.id,
        packSize: form.size,
        deliveryAddress: form.address.trim(),
        customerMessage: form.message.trim(),
      };
      setStatus('submitting');
      try {
        const result = await orderService.submitOrder(orderData);
        setSubmitted({
          ...orderData,
          productName: product.name,
          totalPrice: formatPrice(total),
          orderId: result.orderId,
        });
        setStatus('success');
      } catch (err) {
        console.error('Order submission failed:', err);
        setStatus('error');
      }
    },
    [form, product, total, status]
  );

  if (!open) return null;

  const field = 'w-full rounded-xl border-2 border-charcoal/15 bg-white px-4 py-2.5 text-sm focus:border-forest focus:outline-none';
  const busy = status === 'submitting';

  return (
    <div className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="order-title" tabIndex={-1} className="max-h-[92vh] w-full max-w-lg animate-pop overflow-y-auto rounded-2xl bg-white p-6 sm:p-8">
        {status === 'success' && submitted ? (
          <div>
            <CheckCircle2 className="h-12 w-12 text-forest" aria-hidden="true" />
            <h2 id="order-title" className="mt-3 text-2xl font-bold text-forest">{orderModal.successTitle}</h2>
            <p className="mt-2 text-sm">{orderModal.successText}</p>
            <dl className="mt-5 space-y-2 rounded-2xl bg-cream p-4 text-sm">
              {[
                ['Order ID', submitted.orderId],
                ['Product', submitted.productName],
                ['Pack size', submitted.packSize],
                ['Total price', submitted.totalPrice],
                ['Name', submitted.customerName],
                ['Contact', submitted.contactNumber],
                ['Address', submitted.deliveryAddress],
                ['Notes', submitted.customerMessage || 'None'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 font-semibold">{k}</dt><dd className="break-words">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => { setForm(emptyForm(product.id, orderPackSizes[0])); setErrors({}); setSubmitted(null); setStatus('idle'); }} className="rounded-full bg-forest px-6 py-2.5 font-semibold text-white">Place Another Order</button>
              <button onClick={onClose} className="rounded-full border-2 border-forest px-6 py-2.5 font-semibold text-forest">Close</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex items-start justify-between gap-4">
              <h2 id="order-title" className="text-2xl font-bold text-forest sm:text-3xl">{orderModal.heading}</h2>
              <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-cream"><X /></button>
            </div>
            <p className="mt-2 text-sm">{orderModal.subtext}</p>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-semibold">Choose your Kathal</legend>
              <div className="grid grid-cols-2 gap-3">
                {products.items.map((p) => (
                  <button key={p.id} type="button" aria-pressed={form.productId === p.id} onClick={() => chooseProduct(p.id)}
                    className={`rounded-2xl border-2 p-2 text-left text-sm font-medium transition ${form.productId === p.id ? 'border-forest bg-forest/5' : 'border-charcoal/15 hover:border-forest/50'}`}>
                    <span className="mb-2 block aspect-[16/10] overflow-hidden rounded-xl bg-harvest/40">
                      <img src={p.image} alt="" onError={hideBrokenImage} className="h-full w-full object-cover" />
                    </span>
                    {p.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-semibold">Pack size</legend>
              <div className="flex flex-wrap gap-2">
                {orderPackSizes.map((s) => (
                  <button key={s} type="button" aria-pressed={form.size === s} onClick={() => setForm((f) => ({ ...f, size: s }))}
                    className={`rounded-full border-2 border-forest px-4 py-1.5 text-sm font-medium transition ${form.size === s ? 'bg-forest text-white' : 'bg-white text-forest hover:bg-forest/10'}`}>{s}</button>
                ))}
              </div>
              <p className="mt-3 flex items-center justify-between rounded-xl bg-cream px-4 py-3 text-sm font-semibold" aria-live="polite">
                <span>Total price <span className="font-normal text-charcoal/60">({formatPrice(product.pricePerKg)}/kg)</span></span>
                <span className="text-xl text-forest">{formatPrice(total)}</span>
              </p>
            </fieldset>

            <div className="mt-5">
              <label htmlFor="o-name" className="mb-1 block text-sm font-semibold">Full Name *</label>
              <input id="o-name" className={field} value={form.name} onChange={set('name')} placeholder="Enter your full name." autoComplete="name" aria-invalid={Boolean(errors.name)} />
              {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="o-phone" className="mb-1 block text-sm font-semibold">Contact Number *</label>
              <input id="o-phone" className={field} value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="e.g. 98765 43210" aria-invalid={Boolean(errors.phone)} />
              {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="o-address" className="mb-1 block text-sm font-semibold">Delivery Address *</label>
              <textarea id="o-address" rows={3} className={field} value={form.address} onChange={set('address')} placeholder="Enter your complete delivery address in Pune, including area, landmark and PIN code." aria-invalid={Boolean(errors.address)} />
              {errors.address && <p className="mt-1 text-xs text-red-700">{errors.address}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="o-message" className="mb-1 block text-sm font-semibold">Message / Notes</label>
              <textarea id="o-message" rows={2} className={field} value={form.message} onChange={set('message')} placeholder="Any special instructions, preferred delivery time or questions?" />
            </div>

            {status === 'error' && (
              <div role="alert" className="mt-5 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-800">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>{orderModal.errorText}</p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" disabled={busy} className="flex items-center gap-2 rounded-full bg-forest px-7 py-3 font-semibold text-white transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70">
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {busy ? 'Submitting Request...' : status === 'error' ? 'Retry' : 'Submit Request'}
              </button>
              <button type="button" onClick={onClose} className="rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest">Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
