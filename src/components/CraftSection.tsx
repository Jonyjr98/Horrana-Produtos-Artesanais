import React from 'react';
import { Sparkles, Heart, Award } from 'lucide-react';

export const CraftSection: React.FC = () => {
  return (
    <section id="atelie" className="py-16 sm:py-24 bg-[#F4EFEA] border-b border-[#EAE2D8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Section Header */}
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#8C593B]">
            O Ateliê Horrana
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-[#20150F] tracking-tight leading-tight">
            Feito por mãos apaixonadas por fermentação natural.
          </h2>
          <p className="text-sm font-serif italic text-[#8C593B]">
            "Simples, artesanal, irresistível."
          </p>
        </div>

        {/* Narrative Copy */}
        <div className="space-y-4 text-sm sm:text-base text-[#5E4B3C] font-light leading-relaxed max-w-2xl mx-auto">
          <p>
            Fundada com o propósito de resgatar o sabor autêntico do pão artesanal, a Horrana
            nasceu da dedicação em estudar os processos tradicionais de panificação com fermentação lenta de 24h a 36h.
            Aqui, a pressa não tem vez: cada fornada respeita o tempo da farinha e da maturação biológica.
          </p>
          <p>
            O resultado são pães que perfumam a casa inteira, com sabor marcante, casquinha dourada
            e miolo macio que acolhe a sua digestão com leveza extraordinária.
          </p>
        </div>

        {/* Value Pillars */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#DFCDBB] space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8C593B]">
              <Sparkles className="w-4 h-4 text-[#C97A3E]" />
              <span>Maturação 24h</span>
            </div>
            <p className="text-xs text-[#6C5747] leading-relaxed">
              Fermentação controlada de 24h a 36h para máxima digestibilidade e leveza.
            </p>
          </div>

          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#DFCDBB] space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8C593B]">
              <Heart className="w-4 h-4 text-[#C97A3E]" />
              <span>100% Artesanal</span>
            </div>
            <p className="text-xs text-[#6C5747] leading-relaxed">
              Massa sovada e modelada à mão, assada em forno industrial no ponto exato.
            </p>
          </div>

          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#DFCDBB] space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8C593B]">
              <Award className="w-4 h-4 text-[#C97A3E]" />
              <span>Sob Encomenda</span>
            </div>
            <p className="text-xs text-[#6C5747] leading-relaxed">
              Sem desperdício: fornadas dedicadas e frescas preparadas para o seu horário.
            </p>
          </div>
        </div>

        {/* Founder Signature */}
        <div className="pt-6 border-t border-[#EAE2D8] flex items-center justify-center gap-8 text-xs text-[#7A6453]">
          <div>
            <span className="font-serif font-bold text-lg text-[#20150F] block">Flávia Horrana</span>
            <span>Padeira-Chefe & Fundadora</span>
          </div>
          <div className="h-8 w-px bg-[#DFCDBB]" />
          <div>
            <span className="font-serif font-bold text-lg text-[#20150F] block">João Pessoa - PB</span>
            <span>Ateliê de Pães Artesanais</span>
          </div>
        </div>

      </div>
    </section>
  );
};
