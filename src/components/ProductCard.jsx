import { useState } from 'react';
import { calculatePrice, formatPrice } from '../config/siteConfig';
import { hideBrokenImage } from '../utils/validation';

export default function ProductCard({ product, onOrder }) {
  const [size, setSize] = useState(product.packSizes[0]);
  const total = calculatePrice(product.pricePerKg, size);

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[4/3] bg-harvest/40">
        <img src={product.image} alt={product.imageAlt} loading="lazy" onError={hideBrokenImage} className="h-full w-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-forest">{product.name}</h3>
        <p className="mt-2 text-sm text-charcoal/80">{product.description}</p>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={`Pack size for ${product.name}`}>
          {product.packSizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={`rounded-full border-2 border-forest px-4 py-1.5 text-sm font-medium transition ${size === s ? 'bg-forest text-white' : 'bg-white text-forest hover:bg-forest/10'}`}
            >
              {s}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xl font-semibold text-forest">
          {formatPrice(total)} <span className="text-sm font-normal text-charcoal/60">· {formatPrice(product.pricePerKg)}/kg</span>
        </p>

        <button onClick={() => onOrder(product.id, size)} className="mt-4 w-full rounded-full bg-forest px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg">
          {product.cta}
        </button>
      </div>
    </article>
  );
}
