import React, { useState } from 'react';
import { BAKERY_INFO } from '../data/products';
import { getBakeryWhatsApp, setBakeryWhatsApp } from '../utils/whatsapp';
import { Phone, Settings, Check } from 'lucide-react';
import { HorranaLogo } from './HorranaLogo';

export const Footer: React.FC = () => {
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [customPhone, setCustomPhone] = useState(() => getBakeryWhatsApp());
  const [saveFeedback, setSaveFeedback] = useState(false);

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    setBakeryWhatsApp(customPhone);
    setSaveFeedback(true);
    setTimeout(() => {
      setSaveFeedback(false);
      setIsEditingPhone(false);
    }, 1200);
  };

  return (
    <footer className="bg-[#20150F] text-[#EAE2D8] pt-14 pb-10 border-t border-[#382417]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#382417]">
          
          {/* Brand Col (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <HorranaLogo size="sm" variant="light" showSubtitle={false} className="w-12 h-12 shrink-0" />
              <div>
                <span className="font-serif text-2xl font-bold text-[#FAF7F2] tracking-tight block leading-tight">
                  Horrana
                </span>
                <div className="text-[11px] uppercase tracking-widest text-[#C97A3E] font-medium">
                  Produtos Artesanais
                </div>
              </div>
            </div>
            <p className="text-xs font-serif italic text-[#DECBB9]">
              "Simples, artesanal, irresistível."
            </p>
            <p className="text-xs text-[#BFAEA0] leading-relaxed max-w-sm">
              Pães artesanais, pão brioche, pão caixa e recheados salgados e doces assados no ponto com carinho e qualidade.
            </p>
          </div>

          {/* Opening Hours (4 cols) */}
          <div className="md:col-span-4 space-y-2">
            <div className="text-xs uppercase tracking-wider text-[#C97A3E] font-semibold">
              Horários & Atendimento
            </div>
            <div className="text-xs text-[#D8C7B8] space-y-1">
              <div>{BAKERY_INFO.hours}</div>
              <div className="text-[#8C593B] italic">{BAKERY_INFO.closedDays}</div>
              <div className="pt-2 text-xs text-[#BFAEA0]">
                📍 {BAKERY_INFO.address}
              </div>
            </div>
          </div>

          {/* Quick Links & WhatsApp Phone Tool (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <div className="text-xs uppercase tracking-wider text-[#C97A3E] font-semibold">
              Contato & Encomendas
            </div>
            <div className="text-xs text-[#D8C7B8] space-y-1.5">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp: {BAKERY_INFO.phoneFormatted}</span>
              </div>
              <div className="text-[#BFAEA0]">
                Instagram: {BAKERY_INFO.instagram}
              </div>
            </div>

            {/* Admin tool: Customize bakery phone number */}
            <div className="pt-3">
              {!isEditingPhone ? (
                <button
                  onClick={() => setIsEditingPhone(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] text-[#A69383] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  title="Altere o número de WhatsApp que recebe as mensagens do site"
                >
                  <Settings className="w-3 h-3" />
                  <span>Configurar número do WhatsApp</span>
                </button>
              ) : (
                <form onSubmit={handleSavePhone} className="space-y-1.5 p-2 bg-[#2D1E16] rounded-lg border border-[#442E21]">
                  <label className="text-[10px] text-[#C97A3E] block font-semibold">
                    Número do WhatsApp (DDI + DDD + Número):
                  </label>
                  <input
                    type="text"
                    value={customPhone}
                    onChange={(e) => setCustomPhone(e.target.value)}
                    placeholder="5583999658957"
                    className="w-full text-xs p-1.5 bg-[#1C120D] text-white rounded border border-[#523829] focus:outline-none focus:border-[#C97A3E]"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="px-2 py-1 bg-[#25D366] text-[#0A3816] text-[10px] font-bold rounded flex items-center gap-1"
                    >
                      {saveFeedback ? <Check className="w-3 h-3" /> : 'Salvar'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingPhone(false)}
                      className="text-[10px] text-gray-400 hover:text-white"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7665]">
          <div>
            © {new Date().getFullYear()} Horrana, Produtos Artesanais. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-3">
            <span>Pães Artesanais</span>
            <span aria-hidden="true">·</span>
            <span>Pães Recheados</span>
            <span aria-hidden="true">·</span>
            <span>João Pessoa - PB</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
