import { ShoppingBasket, ClipboardList, Scissors, Truck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const ICONS = { ShoppingBasket, ClipboardList, Scissors, Truck };

export default function HowItWorks() {
  const { heading, steps } = siteConfig.howItWorks;
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-12 text-center text-3xl font-bold text-forest sm:text-4xl">{heading}</h2>
        <ol className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.title} className="rounded-2xl bg-cream p-5 text-center sm:p-6">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-harvest text-forest">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold text-forest/70">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-forest">{s.title}</h3>
                <p className="mt-2 text-sm">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
