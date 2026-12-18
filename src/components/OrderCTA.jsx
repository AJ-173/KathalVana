import { Leaf } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function OrderCTA({ onOrder }) {
  const c = siteConfig.orderCta;
  return (
    <section id="contact" className="relative overflow-hidden bg-forest py-20 text-center text-white">
      <Leaf className="absolute -left-6 top-6 h-32 w-32 -rotate-12 text-white/5" aria-hidden="true" />
      <Leaf className="absolute -right-4 bottom-4 h-40 w-40 rotate-45 text-white/5" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl px-5">
        <h2 className="text-3xl font-bold sm:text-5xl">{c.headline}</h2>
        <p className="mt-4">{c.text}</p>
        <button onClick={() => onOrder()} className="mt-8 rounded-full bg-harvest px-8 py-3 font-semibold text-charcoal transition hover:-translate-y-0.5 hover:shadow-lg">
          {c.cta}
        </button>
      </div>
    </section>
  );
}
