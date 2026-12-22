import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { createGeneralWhatsAppLink } from '../utils/whatsapp';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export const FloatingWhatsApp = () => {

  // 2. Função que dispara o evento para o Analytics
  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'generate_lead', {
        event_category: 'Contato',
        event_label: 'Botão Flutuante WhatsApp',
        value: 1,
      });
    }
  };

  return (
    <a
      href="https://wa.me/seu-numero"
      target="_blank"
      rel="noreferrer"
      onClick={handleWhatsAppClick} // 3. Vincula o clique aqui!
      className="..."
    >
      {/* Ícone e conteúdo do botão */}
    </a>
  );
};
export const FloatingWhatsApp: React.FC = () => {
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const whatsAppUrl = createGeneralWhatsAppLink();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      
      {/* Small popover prompt reminding user of the site attribution */}
      {!bubbleDismissed && (
        <div className="hidden sm:flex items-center gap-2 bg-[#20150F] text-[#FAF7F2] text-xs py-2 px-3.5 rounded-xl shadow-lg border border-[#3D281C] animate-in fade-in slide-in-from-bottom-2 duration-200 max-w-xs">
          <div>
            <span className="font-semibold block text-[#E29D52]">Atendimento no WhatsApp</span>
            <span className="text-[11px] text-[#D0BEA7]">
              Fale conosco e agende sua fornada artesanal
            </span>
          </div>
          <button
            onClick={() => setBubbleDismissed(true)}
            aria-label="Fechar balão"
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main floating button */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar via WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A3816] rounded-full shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <MessageCircle className="w-7 h-7 fill-[#0A3816]/10 group-hover:scale-105 transition-transform" />

        {/* Pulse indicator */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#128C7E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#075E54] border-2 border-white"></span>
        </span>
      </a>
    </div>
  );
};
