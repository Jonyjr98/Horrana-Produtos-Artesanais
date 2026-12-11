import React from 'react';
import { BAKE_SCHEDULE, TESTIMONIALS } from '../data/products';
import { Clock, Star, Flame, Sparkles } from 'lucide-react';

export const BakeScheduleSection: React.FC = () => {
  return (
    <section id="fornadas" className="py-16 sm:py-24 bg-[#F4EFEA] border-b border-[#EAE2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Fornadas Timetable */}
        <div>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C593B] mb-2">
              <Flame className="w-3.5 h-3.5 text-[#C97A3E]" />
              <span>Cronograma de Forno</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#20150F] tracking-tight">
              Horário das Fornadas Quentes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5E4B3C] font-light">
              Assamos em nosso forno industrial respeitando o ponto exato de cada receita. Confira quando
              os pães artesanais e pães recheados saem quentinhos do forno:
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {BAKE_SCHEDULE.map((item) => (
              <div
                key={item.day}
                className="bg-[#FAF7F2] p-6 rounded-xl border border-[#DFCDBB] flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#20150F] border-b border-[#EAE2D8] pb-2">
                    {item.day}
                  </h3>
                  <div className="mt-4 space-y-3 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#8C593B] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#20150F] block">Fornada Matutina</span>
                        <span className="text-[#6C5747]">{item.morningBake}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#C97A3E] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#20150F] block">Fornada da Tarde / Brunch</span>
                        <span className="text-[#6C5747]">{item.afternoonBake}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#EAE2D8] text-[11px] text-[#8C593B]">
                  *Recomendamos agendar com até 24h de antecedência.
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="pt-8 border-t border-[#EAE2D8]">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#8C593B] mb-2">
              Opinião de Quem Ama Nosso Pão
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#20150F] tracking-tight">
              Aroma que conquista à primeira mordida
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-[#FAF7F2] p-6 rounded-xl border border-[#DFCDBB] flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-[#C97A3E]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-[#443224] italic leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAE2D8]">
                  <div className="font-serif font-semibold text-[#20150F] text-sm">{t.name}</div>
                  <div className="text-[11px] text-[#7A6453]">{t.role}</div>
                  <div className="mt-1 text-[11px] text-[#8C593B] font-medium">
                    Item favorito: {t.favoriteItem}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
