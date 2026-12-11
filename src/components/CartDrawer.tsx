import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag, Send, MapPin } from 'lucide-react';
import { CartItem } from '../types';
import { createFullScheduleWhatsAppLink } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [date, setDate] = useState('');
  const [fulfillmentType, setFulfillmentType] = useState<'retirada' | 'entrega'>('retirada');
  const [address, setAddress] = useState('');
  const [timeSlot, setTimeSlot] = useState('08h30 — 10h30 (Manhã)');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const formattedTotal = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // Generate WhatsApp checkout link
  const { url: whatsAppCheckoutUrl } = createFullScheduleWhatsAppLink({
    schedule: {
      customerName,
      customerPhone,
      fulfillmentType,
      address: fulfillmentType === 'entrega' ? address : undefined,
      date,
      timeSlot,
      notes,
    },
    cartItems,
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between border-l border-[#DFCDBB] animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#EAE2D8] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#8C593B]" />
            <h3 className="font-serif font-semibold text-lg text-[#20150F]">
              Sua Sacola de Encomendas
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar sacola"
            className="p-1.5 text-[#5E4B3C] hover:text-[#20150F] hover:bg-[#F4EFEA] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {cartItems.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-[#DFCDBB] mx-auto stroke-1" />
              <div className="text-base font-serif font-medium text-[#20150F]">
                Sua sacola está vazia
              </div>
              <p className="text-xs text-[#7A6453] max-w-xs mx-auto">
                Explore nosso cardápio de pães artesanais e pães recheados frescos para adicionar itens.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              <div className="divide-y divide-[#EAE2D8]">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#20150F] truncate">
                        {item.product.name}
                      </div>
                      <div className="text-xs text-[#7A6453]">
                        {item.product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} un.
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-[#DFCDBB] rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="px-2 py-1 text-[#5E4B3C] hover:bg-[#F4EFEA]"
                          aria-label="Diminuir"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="px-2 py-1 text-[#5E4B3C] hover:bg-[#F4EFEA]"
                          aria-label="Aumentar"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                        aria-label="Remover item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Checkout Form Fields */}
              <div className="pt-4 border-t border-[#EAE2D8] space-y-3 bg-white p-4 rounded-xl border">
                <div className="text-xs font-semibold uppercase text-[#8C593B]">
                  Dados rápidos para o agendamento
                </div>

                <div>
                  <label className="block text-[11px] text-[#7A6453] mb-1">Seu Nome</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full text-xs p-2.5 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:ring-1 focus:ring-[#8C593B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-[#7A6453] mb-1">Data Desejada</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:ring-1 focus:ring-[#8C593B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#7A6453] mb-1">Modalidade</label>
                    <select
                      value={fulfillmentType}
                      onChange={(e) => setFulfillmentType(e.target.value as any)}
                      className="w-full text-xs p-2 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:ring-1 focus:ring-[#8C593B]"
                    >
                      <option value="retirada">🧺 Retirada</option>
                      <option value="entrega">🚚 Entrega</option>
                    </select>
                  </div>
                </div>

                {/* Conditional Delivery Address Input */}
                {fulfillmentType === 'entrega' && (
                  <div className="p-3 bg-[#FAF4ED] border border-[#E8D6C4] rounded-lg space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8C593B]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Endereço Completo de Entrega</span>
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número, complemento, bairro e ponto de referência"
                      className="w-full text-xs p-2 rounded-lg border border-[#DFCDBB] bg-white focus:ring-1 focus:ring-[#8C593B] focus:border-[#8C593B] resize-none"
                    />
                    <span className="text-[10px] text-[#8C7563] block">
                      A taxa de entrega é combinada diretamente pelo WhatsApp conforme o bairro em João Pessoa.
                    </span>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] text-[#7A6453] mb-1">Horário de preferência</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white"
                  >
                    <option value="08h30 — 10h30 (Manhã)">08h30 — 10h30 (Manhã)</option>
                    <option value="11h00 — 13h00 (Almoço/Brunch)">11h00 — 13h00 (Almoço/Brunch)</option>
                    <option value="15h30 — 18h00 (Fim de Tarde)">15h30 — 18h00 (Fim de Tarde)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-[#7A6453] mb-1">Observações (Opcional)</label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Mandar pão fatiado, embalar para presente"
                    className="w-full text-xs p-2 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-[#EAE2D8] bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#7A6453]">Subtotal dos itens:</span>
              <span className="font-serif font-bold text-xl text-[#20150F] tabular-nums">
                {formattedTotal}
              </span>
            </div>

            {/* Direct WhatsApp CTA */}
            <a
              href={whatsAppCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A3816] font-bold text-sm rounded-xl shadow-md transition-all active:scale-98"
            >
              <MessageCircle className="w-4 h-4 fill-[#0A3816]/20" />
              <span>Agendar Itens no WhatsApp</span>
              <Send className="w-3.5 h-3.5 opacity-75" />
            </a>

            <div className="text-[11px] text-center text-[#7A6453]">
              Ao clicar, você será direcionado ao WhatsApp com o resumo da sua encomenda.
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
