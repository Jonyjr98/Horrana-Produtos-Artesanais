declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}
import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CraftSection } from './components/CraftSection';
import { MenuSection } from './components/MenuSection';
import { ScheduleSection } from './components/ScheduleSection';
import { BakeScheduleSection } from './components/BakeScheduleSection';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { CartItem, Product } from './types';
import { Check } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const cartTotalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      export function SeuComponenteDoBotao() {

  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'generate_lead', {
        event_category: 'Contato',
        event_label: 'Botão WhatsApp Landing Page',
        value: 1,
      });
    }
  };

  return (
     <a
      href="[suspicious link removed]."
      target="_blank"
      rel="noreferrer"
      onClick={handleWhatsAppClick}
      className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2"
    >
      Falar no WhatsApp
    </a>
  );
}
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`"${product.name}" adicionado à sacola!`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#20150F] flex flex-col selection:bg-[#C97A3E] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#20150F] text-[#FAF7F2] px-4 py-3 rounded-xl shadow-xl border border-[#3D281C] flex items-center gap-2.5 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setIsCartOpen(true)}
            className="ml-2 underline text-[#E29D52] hover:text-white font-semibold cursor-pointer"
          >
            Ver sacola
          </button>
        </div>
      )}

      {/* Top Bar Header */}
      <Header
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateToSchedule={() => handleScrollToSection('agendamento')}
      />

      {/* Main Content */}
      <main className="flex-1">
        <Hero
          onExploreMenu={() => handleScrollToSection('cardapio')}
          onOpenSchedule={() => handleScrollToSection('agendamento')}
        />

        <CraftSection />

        <MenuSection
          onAddToCart={handleAddToCart}
          onOpenSchedule={() => handleScrollToSection('agendamento')}
          cartCount={cartTotalCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <ScheduleSection
          cartItems={cartItems}
          onClearCart={handleClearCart}
        />

        <BakeScheduleSection />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Footer */}
      <Footer />
    </div>
  );
}
