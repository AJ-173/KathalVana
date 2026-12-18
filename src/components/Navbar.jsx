import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import BrandLogo from './BrandLogo';

export default function Navbar({ onOrder }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-display text-2xl font-bold text-forest">
          <BrandLogo className="h-10 w-10" /> {siteConfig.brand.name}
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {siteConfig.nav.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-forest">{l.label}</a>
          ))}
          <button onClick={() => onOrder()} className="rounded-full bg-forest px-5 py-2.5 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg">
            Order Fresh Kathal
          </button>
        </div>

        <button className="rounded-full p-2 text-forest md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-forest/10 bg-cream px-5 py-5 text-sm font-medium md:hidden">
          {siteConfig.nav.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
          <button onClick={() => { close(); onOrder(); }} className="rounded-full bg-forest px-5 py-3 font-semibold text-white">
            Order Fresh Kathal
          </button>
        </div>
      )}
    </header>
  );
}
