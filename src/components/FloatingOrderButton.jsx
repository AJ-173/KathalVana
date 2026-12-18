import { ShoppingBasket } from 'lucide-react';

export default function FloatingOrderButton({ onOrder }) {
  return (
    <button
      onClick={() => onOrder()}
      className="fixed bottom-5 right-5 z-20 flex items-center gap-2 rounded-full bg-forest px-5 py-3 font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl"
    >
      <ShoppingBasket className="h-5 w-5" aria-hidden="true" /> Order Kathal
    </button>
  );
}
