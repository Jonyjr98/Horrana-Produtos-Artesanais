import React from 'react';
import { BAKERY_INFO } from '../data/products';
import { Phone } from 'lucide-react';
import { HorranaLogo } from './HorranaLogo';

export const Footer: React.FC = () => {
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

          {/* Quick Links & WhatsApp Info (3 cols) */}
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
