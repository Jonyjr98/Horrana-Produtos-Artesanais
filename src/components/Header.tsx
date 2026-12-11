import React, { useState } from 'react';
import { ShoppingBag, MessageCircle, Menu as MenuIcon, X } from 'lucide-react';
import { createGeneralWhatsAppLink } from '../utils/whatsapp';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateToSchedule: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onNavigateToSchedule,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const generalWhatsAppUrl = createGeneralWhatsAppLink();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EAE2D8] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Zone 1: Brand Wordmark (Horrana, produtos artesanais) */}
        <a
          href="#"
          className="flex flex-col group text-left"
        >
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#20150F] group-hover:text-[#8C593B] transition-colors leading-none">
            Horrana
          </span>
          <span className="text-[11px] uppercase tracking-widest text-[#8C593B] font-semibold mt-1">
            Produtos Artesanais
          </span>
        </a>

        {/* Zone 2: 4 clean text navigation links with subtle hover underlines */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5E4B3C]">
          <a
            href="#atelie"
            className="hover:text-[#20150F] border-b border-transparent hover:border-[#8C593B] pb-0.5 transition-all"
          >
            O Ateliê
          </a>
          <a
            href="#cardapio"
            className="hover:text-[#20150F] border-b border-transparent hover:border-[#8C593B] pb-0.5 transition-all"
          >
            Cardápio
          </a>
          <a
            href="#agendamento"
            className="hover:text-[#20150F] border-b border-transparent hover:border-[#8C593B] pb-0.5 transition-all"
          >
            Agendamento
          </a>
          <a
            href="#fornadas"
            className="hover:text-[#20150F] border-b border-transparent hover:border-[#8C593B] pb-0.5 transition-all"
          >
            Fornadas
          </a>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-3">
          {/* Cart / Sacola Trigger */}
          <button
            onClick={onOpenCart}
            aria-label="Ver sacola de pedidos"
            className="relative p-2.5 text-[#20150F] hover:text-[#8C593B] bg-white border border-[#EAE2D8] rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline text-xs font-semibold tracking-wide uppercase">
              Sacola
            </span>
            {cartCount > 0 && (
              <span className="bg-[#A84928] text-white text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          {/* Primary WhatsApp Order CTA */}
          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A3816] text-xs font-bold rounded-lg shadow-sm transition-all whitespace-nowrap active:scale-98"
            title="Agendar pelo WhatsApp"
          >
            <MessageCircle className="w-4 h-4 fill-[#0A3816]/10" />
            <span>Agendar no WhatsApp</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
            className="md:hidden p-2 text-[#20150F] hover:bg-[#F4EFEA] rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-[#EAE2D8] px-6 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-[#443224]">
            <a
              href="#atelie"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A84928]"
            >
              O Ateliê
            </a>
            <a
              href="#cardapio"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A84928]"
            >
              Cardápio Completo
            </a>
            <a
              href="#agendamento"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToSchedule();
              }}
              className="py-1 text-[#A84928] font-semibold"
            >
              Agendar Encomenda
            </a>
            <a
              href="#fornadas"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A84928]"
            >
              Horário das Fornadas
            </a>
          </nav>

          <div className="pt-3 border-t border-[#EAE2D8]">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] text-[#0A3816] text-sm font-bold rounded-lg shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
