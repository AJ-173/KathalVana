import { siteConfig } from '../config/siteConfig';
import { hideBrokenImage } from '../utils/validation';

export default function Hero({ onOrder }) {
  const h = siteConfig.hero;
  return (
    <section id="home" className="relative flex min-h-[560px] items-center overflow-hidden bg-[#f6ecd2] lg:min-h-[640px]">
      <img src={h.image} alt={h.imageAlt} onError={hideBrokenImage} className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-cream/55 lg:bg-gradient-to-r lg:from-cream/95 lg:via-cream/45 lg:to-transparent" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16">
        <span className="inline-block rounded-full bg-harvest px-4 py-1 text-sm font-semibold">{h.badge}</span>
        <h1 className="mt-4 max-w-xl text-4xl font-bold leading-tight text-forest sm:text-5xl lg:text-6xl">{h.headline}</h1>
        <p className="mt-4 max-w-md text-base sm:text-lg">{h.subtext}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => onOrder()} className="rounded-full bg-forest px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg">
            {h.primaryCta}
          </button>
          <a href="#products" className="rounded-full border-2 border-forest px-7 py-3 font-semibold text-forest transition hover:-translate-y-0.5 hover:bg-forest hover:text-white">
            {h.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
