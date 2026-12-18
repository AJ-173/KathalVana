import { Sparkles, PackageCheck, MapPin, Soup } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const ICONS = { Sparkles, PackageCheck, MapPin, Soup };

export default function WhyKathalVana() {
  const { heading, items } = siteConfig.why;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-12 text-center text-3xl font-bold text-forest sm:text-4xl">{heading}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => {
            const Icon = ICONS[it.icon];
            return (
              <div key={it.title} className="rounded-2xl bg-white p-6 shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-harvest">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-forest">{it.title}</h3>
                <p className="mt-2 text-sm">{it.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
