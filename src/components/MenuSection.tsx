import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Calendar, ShoppingBag } from 'lucide-react';
import { HorranaLogo } from './HorranaLogo';

interface MenuSectionProps {
  onAddToCart: (product: Product) => void;
  onOpenSchedule: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onOpenSchedule,
  cartCount,
  onOpenCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const filteredProducts =
    selectedCategory === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="cardapio" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-[#EAE2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Brand Seal Card from Official Cardápio */}
        <div className="mb-10 p-6 sm:p-8 bg-[#F4EDE4] rounded-2xl border border-[#DFCDBB] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <HorranaLogo size="md" showSubtitle={false} className="shrink-0" />
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#8C593B]">
                Cardápio Oficial da Casa
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#20150F]">
                Horrana · Pães Artesanais
              </h3>
              <p className="text-sm font-serif italic text-[#8C593B]">
                "Simples, artesanal, irresistível."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center text-xs text-[#5E4B3C]">
            <div className="bg-white/80 p-3 rounded-lg border border-[#DFCDBB]/70">
              <span className="block text-[10px] uppercase font-bold text-[#8C593B]">Pão Brioche</span>
              <span className="font-serif font-bold text-base text-[#20150F]">R$ 24,00</span>
              <span className="block text-[10px] text-[#7A6453]">600g a 700g</span>
            </div>
            <div className="bg-white/80 p-3 rounded-lg border border-[#DFCDBB]/70">
              <span className="block text-[10px] uppercase font-bold text-[#8C593B]">Recheados Salgados</span>
              <span className="font-serif font-bold text-base text-[#20150F]">R$ 18,00</span>
              <span className="block text-[10px] text-[#7A6453]">450g a 500g</span>
            </div>
            <div className="bg-white/80 p-3 rounded-lg border border-[#DFCDBB]/70 col-span-2 sm:col-span-1">
              <span className="block text-[10px] uppercase font-bold text-[#8C593B]">Recheados Doces</span>
              <span className="font-serif font-bold text-base text-[#20150F]">R$ 22,00</span>
              <span className="block text-[10px] text-[#7A6453]">450g a 500g</span>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#EAE2D8]">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#8C593B] mb-2">
              Cardápio das Fornadas
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#20150F] tracking-tight">
              Pães Artesanais & Pães Recheados
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5E4B3C] font-light">
              Escolha suas delícias para agendar a retirada no balcão ou entrega.
              Cada receita é produzida fresca sob demanda.
            </p>
          </div>

          {/* Quick Schedule or Cart reminder button */}
          <div className="flex items-center gap-3 shrink-0">
            {cartCount > 0 ? (
              <button
                onClick={onOpenCart}
                className="px-4 py-2.5 bg-[#A84928] hover:bg-[#8D3B1F] text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Ver Sacola ({cartCount} itens)</span>
              </button>
            ) : (
              <button
                onClick={onOpenSchedule}
                className="px-4 py-2.5 bg-white hover:bg-[#F4EFEA] border border-[#DFCDBB] text-[#20150F] text-xs font-medium rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#8C593B]" />
                <span>Agendar com Cardápio Livre</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Controls (Segmented Tabs) */}
        <div className="py-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#20150F] text-[#FAF7F2] shadow-xs'
                    : 'bg-[#F4EFEA] text-[#5E4B3C] hover:bg-[#EAE2D8] hover:text-[#20150F]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Bottom Banner reminding about WhatsApp direct customization */}
        <div className="mt-14 p-6 bg-[#F4EFEA] rounded-xl border border-[#DFCDBB] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-serif font-semibold text-[#20150F] text-base">
              Procurando uma encomenda especial para eventos ou aniversários?
            </h4>
            <p className="text-xs text-[#5E4B3C] mt-1">
              Fazemos mini pães para eventos, fornadas sob encomenda e montagens personalizadas.
            </p>
          </div>
          <button
            onClick={onOpenSchedule}
            className="px-5 py-2.5 bg-[#20150F] hover:bg-[#3D281C] text-white text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer"
          >
            Fazer Pedido Sob Medida
          </button>
        </div>

      </div>
    </section>
  );
};
