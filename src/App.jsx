import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import HowItWorks from './components/HowItWorks';
import WhyKathalVana from './components/WhyKathalVana';
import About from './components/About';
import OrderCTA from './components/OrderCTA';
import Footer from './components/Footer';
import FloatingOrderButton from './components/FloatingOrderButton';
import OrderModal from './components/OrderModal';
import PolicyModal from './components/PolicyModal';

export default function App() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [preset, setPreset] = useState(null);
  const [policy, setPolicy] = useState(null);

  // Called with no arguments from generic CTAs, or (productId, size) from a product card.
  const openOrder = (productId, size) => {
    setPreset(productId ? { productId, size } : null);
    setOrderOpen(true);
  };
  const closeOrder = useCallback(() => setOrderOpen(false), []);
  const closePolicy = useCallback(() => setPolicy(null), []);

  return (
    <>
      <Navbar onOrder={openOrder} />
      <main>
        <Hero onOrder={openOrder} />
        <Products onOrder={openOrder} />
        <HowItWorks />
        <WhyKathalVana />
        <About />
        <OrderCTA onOrder={openOrder} />
      </main>
      <Footer onOpenPolicy={setPolicy} />
      <FloatingOrderButton onOrder={openOrder} />
      <OrderModal open={orderOpen} preset={preset} onClose={closeOrder} />
      <PolicyModal policyKey={policy} onClose={closePolicy} />
    </>
  );
}
