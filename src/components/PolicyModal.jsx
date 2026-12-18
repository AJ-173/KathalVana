import { useRef } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import useModalA11y from '../utils/useModalA11y';

export default function PolicyModal({ policyKey, onClose }) {
  const ref = useRef(null);
  const open = Boolean(policyKey);
  useModalA11y(open, onClose, ref);
  if (!open) return null;
  const policy = siteConfig.policies[policyKey];
  if (!policy) return null;

  return (
    <div className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="policy-title" tabIndex={-1} className="max-h-[90vh] w-full max-w-lg animate-pop overflow-y-auto rounded-2xl bg-white p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="policy-title" className="text-2xl font-bold text-forest">{policyKey}</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-cream"><X /></button>
        </div>
        <p className="mt-3 text-sm">{policy.intro}</p>
        {policy.sections.map((s) => (
          <div key={s.heading} className="mt-5">
            <h3 className="font-body text-base font-semibold text-forest">{s.heading}</h3>
            {s.body && <p className="mt-1 text-sm">{s.body}</p>}
            {s.list && <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
          </div>
        ))}
        <p className="mt-6 text-xs italic text-charcoal/60">{policy.note}</p>
        <button onClick={onClose} className="mt-5 rounded-full bg-forest px-6 py-2.5 font-semibold text-white">Close</button>
      </div>
    </div>
  );
}
