import React from 'react';
import { MessageCircle, Clock, Calendar, ArrowDown } from 'lucide-react';
import { BakeryVisual } from './BakeryVisuals';
import { createGeneralWhatsAppLink } from '../utils/whatsapp';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenSchedule: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onOpenSchedule }) => {
  const generalWhatsAppUrl = createGeneralWhatsAppLink();

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 border-b border-[#EAE2D8]">
      {/* Background subtle grain pattern */}
      <div className="absolute inset-0 bg-[#FAF7F2] -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C97A3E]/8 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#3F5E4D]/5 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Actions (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean unboxed metadata lead (No pills!) */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C593B]">
              <span>Horrana</span>
              <span aria-hidden="true" className="text-[#C97A3E]">·</span>
              <span>Produtos Artesanais</span>
              <span aria-hidden="true" className="text-[#C97A3E]">·</span>
              <span>João Pessoa - PB</span>
            </div>

            {/* Display Headline with balanced wrap */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-[#20150F] leading-[1.1] text-balance">
              O tempo que o trigo pede. <br />
              <span className="italic font-normal text-[#8C593B]">O sabor que você merece.</span>
            </h1>

            {/* Body copy */}
            <p className="text-base sm:text-lg text-[#5E4B3C] leading-relaxed max-w-2xl font-light">
              Pães artesanais de fermentação natural e irresistíveis pães recheados
              em fornadas sob encomenda. Cada receita é feita com ingredientes selecionados,
              respeitando o tempo da massa e assada em forno industrial no ponto perfeito.
            </p>

            {/* Primary Action Group */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {/* WhatsApp Scheduling Button */}
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-[#082E12] font-semibold text-sm rounded-lg shadow-sm transition-all hover:shadow-md active:scale-[0.99] group cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-[#082E12]/15 text-[#082E12] transition-transform group-hover:scale-110" />
                <span>Agendar Encomenda no WhatsApp</span>
              </a>

              {/* Secondary Button: Form / Interactive Schedule */}
              <button
                onClick={onOpenSchedule}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white hover:bg-[#F4EFEA] text-[#20150F] border border-[#DFCDBB] font-medium text-sm rounded-lg transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#8C593B]" />
                <span>Montar Pedido Personalizado</span>
              </button>
            </div>

            {/* Proof Metrics (adjacent to claim) */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#EAE2D8] max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#20150F] tabular-nums">
                  24h–36h
                </div>
                <div className="text-xs text-[#7A6453] mt-0.5">Fermentação Lenta</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#20150F] tabular-nums">
                  100%
                </div>
                <div className="text-xs text-[#7A6453] mt-0.5">Manteiga & Farinhas Nobres</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#20150F] tabular-nums">
                  0%
                </div>
                <div className="text-xs text-[#7A6453] mt-0.5">Químicos ou Conservantes</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase (5 cols on desktop) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#D9CEBF] bg-[#2A1B12] group">
              {/* Bakery Photograph */}
              <div className="aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?q=80&w=1200&auto=format&fit=crop"
                  alt="Pão artesanal de fermentação natural com crosta dourada e alvéolos perfeitos"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="eager"
                />
                
                {/* Subtle vignette gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C110A]/85 via-black/20 to-transparent pointer-events-none" />

                {/* Badge / Label on image */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="bg-[#1C110A]/80 backdrop-blur-xs border border-[#523A2A] px-3 py-1.5 rounded-md text-[11px] text-[#FAF7F2] tracking-wider uppercase font-medium">
                    Pão Artesanal · Forno Industrial
                  </div>
                  <span className="bg-[#C97A3E] text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                    24h Maturação
                  </span>
                </div>
              </div>

              {/* Floating sensory detail bar below image */}
              <div className="p-4 bg-[#231710] text-[#E8DEC9] border-t border-[#3D281C] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C97A3E]" />
                  <span>Fornadas diárias sob encomenda</span>
                </div>
                <button
                  onClick={onExploreMenu}
                  className="text-[#E29D52] hover:text-white font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Ver Cardápio</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
