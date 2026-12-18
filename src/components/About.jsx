import { siteConfig } from '../config/siteConfig';
import { hideBrokenImage } from '../utils/validation';

export default function About() {
  const a = siteConfig.about;
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-forest sm:text-4xl">{a.headline}</h2>
          <p className="mt-4 max-w-prose">{a.text}</p>
          <a href="#products" className="mt-6 inline-block rounded-full border-2 border-forest px-7 py-3 font-semibold text-forest transition hover:-translate-y-0.5 hover:bg-forest hover:text-white">
            {a.cta}
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl bg-harvest/40 shadow-lg">
          <img src={a.image} alt={a.imageAlt} loading="lazy" onError={hideBrokenImage} className="aspect-[4/3] w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
