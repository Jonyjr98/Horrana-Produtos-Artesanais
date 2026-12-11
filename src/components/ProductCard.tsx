import React from 'react';
import { ShoppingBag, MessageCircle, Clock } from 'lucide-react';
import { Product } from '../types';
import { BakeryVisual } from './BakeryVisuals';
import { createProductOrderLink } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const directWhatsAppLink = createProductOrderLink(product);
  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <div className="bg-[#FAF7F2] rounded-xl border border-[#DFCDBB]/90 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group">
      
      {/* Top Media & Visual container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFEA] border-b border-[#EAE2D8]">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        ) : (
          <BakeryVisual type={product.visualTheme.iconType} className="w-full h-full" />
        )}
        
        {/* Subtle non-pill text tag if present */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#20150F]/85 text-[#FAF7F2] text-[11px] font-medium px-2.5 py-1 rounded tracking-wide backdrop-blur-xs">
            {product.badge}
          </div>
        )}

        {/* Portion indicator */}
        <div className="absolute bottom-2.5 right-3 bg-white/90 text-[#5E4B3C] text-[11px] font-medium px-2 py-0.5 rounded shadow-2xs">
          {product.weightOrPortion}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Category & Fermentation */}
          <div className="flex items-center gap-1.5 text-xs text-[#8C593B] font-medium">
            <span>{product.categoryLabel}</span>
            {product.fermentationTime && (
              <>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1 text-[#7A6453]">
                  <Clock className="w-3 h-3 text-[#C97A3E]" />
                  <span>{product.fermentationTime}</span>
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="text-lg font-serif font-semibold text-[#20150F] group-hover:text-[#8C593B] transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#5E4B3C] font-light leading-relaxed line-clamp-3">
            {product.description}
          </p>

          {/* Ingredients highlight */}
          <div className="pt-1 text-[11px] text-[#7A6453]">
            <span className="font-semibold text-[#443224]">Ingredientes: </span>
            {product.ingredients.slice(0, 3).join(', ')}...
          </div>
        </div>

        {/* Bottom Price & Purchase Controls */}
        <div className="pt-3 border-t border-[#EAE2D8] flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-[#7A6453] block">Valor unitário</span>
            <span className="text-xl font-serif font-bold text-[#20150F] tabular-nums">
              {formattedPrice}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Direct WhatsApp single product order */}
            <a
              href={directWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#E8F8EE] hover:bg-[#25D366] text-[#0D5220] hover:text-white rounded-lg transition-colors border border-[#A7E3BD]"
              title={`Pedir ${product.name} diretamente via WhatsApp`}
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Add to Cart */}
            <button
              onClick={() => onAddToCart(product)}
              className="px-3.5 py-2.5 bg-[#20150F] hover:bg-[#3D281C] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 active:scale-97 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Adicionar</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
