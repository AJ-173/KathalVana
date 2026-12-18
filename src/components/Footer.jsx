import { Mail, Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import BrandLogo from './BrandLogo';

export default function Footer({ onOpenPolicy }) {
  const { brand, nav, footer, policies } = siteConfig;
  return (
    <footer className="bg-forest-dark pb-24 pt-12 text-sm text-white/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-display text-2xl font-bold text-white"><BrandLogo className="h-10 w-10" /> {brand.name}</p>
          <p className="mt-3">{brand.tagline}</p>
        </div>
        <div>
          <h3 className="mb-3 font-body text-base font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">{nav.map((l) => (<li key={l.href}><a href={l.href} className="hover:underline">{l.label}</a></li>))}</ul>
        </div>
        <div>
          <h3 className="mb-3 font-body text-base font-semibold text-white">Contact</h3>
          <ul className="space-y-2">
            <li><a href={`mailto:${brand.email}`} className="flex items-center gap-2 break-all hover:underline"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" />{brand.email}</a></li>
            <li><a href={footer.instagramHref} className="flex items-center gap-2 hover:underline"><Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />{footer.instagramLabel}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-body text-base font-semibold text-white">Policies</h3>
          <ul className="space-y-2">
            {Object.keys(policies).map((title) => (
              <li key={title}><button onClick={() => onOpenPolicy(title)} className="text-left underline-offset-2 hover:underline">{title}</button></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/15 px-5 pt-6 text-white/70">© {brand.year} {brand.name}. All Rights Reserved.</p>
    </footer>
  );
}
