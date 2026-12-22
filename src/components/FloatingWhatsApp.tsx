import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { createGeneralWhatsAppLink } from '../utils/whatsapp';

// Declaração para o TypeScript reconhecer o Google Analytics
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export const FloatingWhatsApp: React.FC = () => {
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const whatsAppUrl = createGeneralWhatsAppLink();

  // Função que envia o evento 'generate_lead' para o Google Analytics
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
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      
      {/* Balão de notificação */}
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

      {/* Botão flutuante com o rastreamento conectado */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsAppClick} // 👈 Evento vinculado aqui!
        aria-label="Agendar via WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A3816] rounded-full shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <MessageCircle className="w-7 h-7 fill-[#0A3816]/10 group-hover:scale-105 transition-transform" />

        {/* Indicador pulsante */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#128C7E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#075E54] border-2 border-white"></span>
        </span>
      </a>
    </div>
  );
};
