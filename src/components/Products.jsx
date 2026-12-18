import { siteConfig } from '../config/siteConfig';
import ProductCard from './ProductCard';

export default function Products({ onOrder }) {
  const p = siteConfig.products;
  return (
    <section id="products" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-forest sm:text-4xl">{p.heading}</h2>
          <p className="mt-2">{p.subtitle}</p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {p.items.map((item) => (
            <ProductCard key={item.id} product={item} onOrder={onOrder} />
          ))}
        </div>
      </div>
    </section>
  );
}
