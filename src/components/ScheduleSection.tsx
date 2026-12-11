import React, { useState, useMemo } from 'react';
import { MessageCircle, Calendar, Clock, MapPin, CheckCircle2, ShoppingBag, Sparkles, Send } from 'lucide-react';
import { CartItem, ScheduleData } from '../types';
import { createFullScheduleWhatsAppLink, getBakeryWhatsApp } from '../utils/whatsapp';

interface ScheduleSectionProps {
  cartItems: CartItem[];
  onClearCart?: () => void;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ cartItems }) => {
  // Calculate recommended default date (tomorrow or next day if Sunday/Monday)
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    // If tomorrow is Sunday (day 0), jump to Tuesday (+2 days)
    if (d.getDay() === 0) {
      d.setDate(d.getDate() + 2);
    } else if (d.getDay() === 1) {
      // If tomorrow is Monday (day 1), jump to Tuesday (+1 day)
      d.setDate(d.getDate() + 1);
    }
    return d.toISOString().split('T')[0];
  }, []);

  const [formData, setFormData] = useState<ScheduleData>({
    customerName: '',
    customerPhone: '',
    fulfillmentType: 'retirada',
    date: tomorrowStr,
    timeSlot: '08h00 — 10h00 (Fornada Quentinha da Manhã)',
    address: '',
    notes: '',
    customProductRequest: '',
  });

  const [copySuccess, setCopySuccess] = useState(false);

  // Time slot options (ending at 18h00 max)
  const timeSlotOptions = [
    '08h00 — 10h00 (Fornada Quentinha da Manhã)',
    '10h30 — 12h30 (Pães Brioche & Pães de Caixa)',
    '14h30 — 16h30 (Pães Recheados Quentinhos)',
    '16h30 — 18h00 (Retirada Fim de Tarde)',
  ];

  // Generate the formatted link and raw message text
  const { url: whatsAppUrl, rawText } = useMemo(() => {
    return createFullScheduleWhatsAppLink({
      schedule: formData,
      cartItems,
    });
  }, [formData, cartItems]);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(rawText);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleInputChange = (field: keyof ScheduleData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="agendamento" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-[#EAE2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C593B]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Agendamento Inteligente</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#20150F] tracking-tight">
            Reserve sua fornada direto no WhatsApp
          </h2>
          <p className="text-sm sm:text-base text-[#5E4B3C] font-light leading-relaxed">
            Como assamos artesanalmente sob encomenda, o agendamento prévio garante que o seu pedido
            estará fresquinho, quentinho e reservado com exclusividade para você. <br className="hidden sm:inline" />
            <span className="font-serif italic text-[#8C593B]">Simples, artesanal, irresistível.</span>
          </p>
        </div>

        {/* Schedule Container Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#DFCDBB] shadow-xs space-y-6">
            
            {/* Step 1: Items Summary */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-2">
                1. Itens do seu Pedido
              </label>
              {cartItems.length > 0 ? (
                <div className="p-4 bg-[#F4EFEA] rounded-xl border border-[#EAE2D8] space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#20150F]">
                    <span className="flex items-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5 text-[#8C593B]" />
                      <span>{cartItems.length} produto(s) selecionado(s) na sacola</span>
                    </span>
                    <span className="text-[#8C593B]">Serão enviados na mensagem</span>
                  </div>
                  <ul className="text-xs text-[#5E4B3C] space-y-1 divide-y divide-[#EAE2D8]/60 pt-1">
                    {cartItems.map((item) => (
                      <li key={item.product.id} className="pt-1.5 flex justify-between">
                        <span>{item.quantity}x {item.product.name}</span>
                        <span className="tabular-nums font-medium">
                          {(item.product.price * item.quantity).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-[#7A6453]">
                    Sua sacola está vazia. Você pode selecionar itens no cardápio acima ou descrever aqui o que deseja:
                  </p>
                  <textarea
                    rows={2}
                    value={formData.customProductRequest}
                    onChange={(e) => handleInputChange('customProductRequest', e.target.value)}
                    placeholder="Ex: 2 Pães Brioche e 1 Pão Recheado Três Queijos"
                    className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
                  />
                </div>
              )}
            </div>

            {/* Step 2: Date & Time slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-2 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8C593B]" />
                  <span>2. Data da Encomenda</span>
                </label>
                <input
                  type="date"
                  value={formData.date}
                  min={tomorrowStr}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
                />
                <span className="text-[11px] text-[#8C593B] mt-1 block">
                  *Fornadas de Terça a Sábado (07h30 às 18h00)
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#8C593B]" />
                  <span>3. Janela de Horário</span>
                </label>
                <select
                  value={formData.timeSlot}
                  onChange={(e) => handleInputChange('timeSlot', e.target.value)}
                  className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
                >
                  {timeSlotOptions.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 3: Fulfillment Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8C593B]" />
                <span>4. Modalidade de Recebimento</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleInputChange('fulfillmentType', 'retirada')}
                  className={`p-3 rounded-lg border text-xs font-medium flex flex-col items-start gap-1 transition-all cursor-pointer ${
                    formData.fulfillmentType === 'retirada'
                      ? 'border-[#20150F] bg-[#20150F] text-white shadow-xs'
                      : 'border-[#DFCDBB] bg-[#FAF7F2] text-[#5E4B3C] hover:bg-[#F4EFEA]'
                  }`}
                >
                  <span className="font-semibold">🧺 Retirada no Ateliê</span>
                  <span className="text-[11px] opacity-85">Sem taxa · Pão quente no balcão</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleInputChange('fulfillmentType', 'entrega')}
                  className={`p-3 rounded-lg border text-xs font-medium flex flex-col items-start gap-1 transition-all cursor-pointer ${
                    formData.fulfillmentType === 'entrega'
                      ? 'border-[#20150F] bg-[#20150F] text-white shadow-xs'
                      : 'border-[#DFCDBB] bg-[#FAF7F2] text-[#5E4B3C] hover:bg-[#F4EFEA]'
                  }`}
                >
                  <span className="font-semibold">🚚 Entrega Agendada</span>
                  <span className="text-[11px] opacity-85">Taxa calculada por bairro</span>
                </button>
              </div>

              {formData.fulfillmentType === 'entrega' && (
                <div className="mt-3 animate-in fade-in duration-150">
                  <input
                    type="text"
                    value={formData.address || ''}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Seu endereço completo (Rua, Número, Apto, Bairro, CEP)"
                    className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
                  />
                </div>
              )}
            </div>

            {/* Step 4: Contact details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-1.5">
                  Seu Nome
                </label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => handleInputChange('customerName', e.target.value)}
                  placeholder="Ex: João da Silva"
                  className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-1.5">
                  Seu WhatsApp de Contato
                </label>
                <input
                  type="tel"
                  value={formData.customerPhone}
                  onChange={(e) => handleInputChange('customerPhone', e.target.value)}
                  placeholder="(83) 99999-9999"
                  className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
                />
              </div>
            </div>

            {/* Step 5: Notes */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7A6453] mb-1.5">
                Observações Especiais (Opcional)
              </label>
              <input
                type="text"
                value={formData.notes || ''}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Ex: Mandar o pão já fatiado; embalar para presente; restrição alimentar..."
                className="w-full text-xs sm:text-sm p-3 rounded-lg border border-[#DFCDBB] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C593B]"
              />
            </div>

          </div>

          {/* Right: Live WhatsApp Preview & Direct Action (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp Phone Mockup Container */}
            <div className="bg-[#E5DDD5] rounded-2xl p-4 sm:p-5 border border-[#CEBAA5] shadow-md relative overflow-hidden">
              {/* WhatsApp Chat Header */}
              <div className="bg-[#075E54] text-white p-3 rounded-xl flex items-center justify-between mb-3 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-serif text-sm font-bold">
                    H
                  </div>
                  <div>
                    <div className="text-xs font-bold leading-tight">Horrana Produtos Artesanais</div>
                    <div className="text-[10px] text-emerald-200">Online · Ateliê de Pães</div>
                  </div>
                </div>
                <div className="text-[10px] bg-emerald-800/80 px-2 py-0.5 rounded text-emerald-100 font-mono">
                  Atendimento
                </div>
              </div>

              {/* Chat Speech Bubble */}
              <div className="bg-[#DCF8C6] text-[#303030] p-3.5 rounded-lg rounded-tr-none shadow-xs text-xs space-y-1.5 font-sans leading-relaxed border border-[#C5E1A5]">
                <div className="whitespace-pre-wrap font-sans text-xs text-[#202020] bg-white/40 p-2.5 rounded">
                  {rawText.replace(/\*Vim através do site[^\n]*\*\s*\n*/i, '')}
                </div>
                <div className="text-[10px] text-right text-gray-500 flex items-center justify-end gap-1 pt-1">
                  <span>Agora</span>
                  <span className="text-[#34B7F1]">✓✓</span>
                </div>
              </div>

              {/* Notice beneath mockup */}
              <div className="mt-3 text-[11px] text-[#6E5845] flex items-center gap-1.5 px-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Mensagem pronta com todos os detalhes para envio direto à padaria.</span>
              </div>
            </div>

            {/* Big Action Button */}
            <div className="space-y-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 bg-[#25D366] hover:bg-[#20ba5a] text-[#0A3816] font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.99] text-center"
              >
                <MessageCircle className="w-5 h-5 fill-[#0A3816]/15" />
                <span>Confirmar e Enviar Agendamento no WhatsApp</span>
                <Send className="w-4 h-4 ml-1 opacity-70" />
              </a>

              <div className="flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="text-xs text-[#7A6453] hover:text-[#20150F] underline cursor-pointer"
                >
                  {copySuccess ? '✓ Mensagem copiada!' : 'Copiar texto da mensagem'}
                </button>
                <span className="text-[11px] text-[#7A6453]">
                  Destino: +{getBakeryWhatsApp()}
                </span>
              </div>
            </div>

            {/* Trust card */}
            <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#DFCDBB] text-xs text-[#5E4B3C] space-y-1">
              <span className="font-semibold text-[#20150F] block">
                Como funciona a confirmação?
              </span>
              <p>
                Nossa equipe recebe a mensagem no WhatsApp, confere a capacidade da fornada para o dia
                escolhido e retorna em minutos com a confirmação e instruções de retirada ou entrega.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
