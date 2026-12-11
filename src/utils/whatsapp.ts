import { CartItem, Product, ScheduleData } from '../types';
import { BAKERY_INFO } from '../data/products';

const PHONE_STORAGE_KEY = 'horrana_whatsapp_number';

export function getBakeryWhatsApp(): string {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(PHONE_STORAGE_KEY);
    if (saved && saved.trim().length >= 10) {
      return saved.replace(/\D/g, '');
    }
  }
  return BAKERY_INFO.defaultPhone;
}

export function setBakeryWhatsApp(phone: string): void {
  if (typeof window !== 'undefined') {
    const cleaned = phone.replace(/\D/g, '');
    localStorage.setItem(PHONE_STORAGE_KEY, cleaned);
  }
}

/**
 * Creates a WhatsApp link for general contact, ensuring the required phrase
 * "Vim através do site" is prominently included.
 */
export function createGeneralWhatsAppLink(customSubject?: string): string {
  const phone = getBakeryWhatsApp();
  const text = `Olá, equipe da *Horrana, Produtos Artesanais*! 👋\n\n*Vim através do site* e gostaria de ${
    customSubject || 'agendar uma encomenda de pães artesanais para os próximos dias.'
  }\n\nPoderiam me informar a disponibilidade das fornadas?`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Creates a WhatsApp link for a specific single product order
 */
export function createProductOrderLink(product: Product): string {
  const phone = getBakeryWhatsApp();
  const priceFormatted = product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const text = `Olá, equipe da *Horrana, Produtos Artesanais*! 👋\n\n*Vim através do site* e gostaria de encomendar:\n🍞 *${product.name}* (${priceFormatted} - ${product.weightOrPortion})\n\nComo posso agendar a data de retirada ou entrega?`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Creates a detailed booking/order link with cart items and schedule details,
 * strongly reinforcing "Vim através do site".
 */
export function createFullScheduleWhatsAppLink(params: {
  schedule: ScheduleData;
  cartItems?: CartItem[];
}): { url: string; rawText: string } {
  const phone = getBakeryWhatsApp();
  const { schedule, cartItems = [] } = params;

  let message = `Olá, equipe da *Horrana, Produtos Artesanais*! 👋\n`;
  message += `*Vim através do site oficial* e gostaria de agendar meu pedido:\n\n`;

  // Customer info
  if (schedule.customerName) {
    message += `👤 *Nome:* ${schedule.customerName.trim()}\n`;
  }
  if (schedule.customerPhone) {
    message += `📱 *Telefone de Contato:* ${schedule.customerPhone.trim()}\n`;
  }

  // Fulfillment and timing
  const fulfillmentLabel = schedule.fulfillmentType === 'entrega' ? '🚚 Entrega Agendada' : '🧺 Retirada no Ateliê';
  message += `📍 *Modalidade:* ${fulfillmentLabel}\n`;

  if (schedule.date) {
    const [year, month, day] = schedule.date.split('-');
    const formattedDate = year && month && day ? `${day}/${month}/${year}` : schedule.date;
    message += `📅 *Data Desejada:* ${formattedDate}\n`;
  }

  if (schedule.timeSlot) {
    message += `⏰ *Horário / Janela:* ${schedule.timeSlot}\n`;
  }

  if (schedule.fulfillmentType === 'entrega' && schedule.address) {
    message += `🏠 *Endereço de Entrega:* ${schedule.address.trim()}\n`;
  }

  message += `\n`;

  // Items from cart or custom request
  if (cartItems.length > 0) {
    message += `🥖 *Itens Escolhidos na Sacola:*\n`;
    let subtotal = 0;
    cartItems.forEach((item) => {
      const itemTotal = item.product.price * item.quantity;
      subtotal += itemTotal;
      const formattedTotal = itemTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
      message += `• ${item.quantity}x ${item.product.name} (${formattedTotal})\n`;
      if (item.notes) {
        message += `   ↳ Obs: ${item.notes}\n`;
      }
    });

    const formattedSubtotal = subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    message += `\n💰 *Total Estimado dos Produtos:* ${formattedSubtotal}\n`;
  } else if (schedule.customProductRequest) {
    message += `🥖 *Itens Solicitados:*\n${schedule.customProductRequest.trim()}\n`;
  } else {
    message += `🥖 *Itens Solicitados:* Gostaria de ver o cardápio da próxima fornada.\n`;
  }

  if (schedule.notes) {
    message += `\n📝 *Observações / Pedidos Especiais:*\n${schedule.notes.trim()}\n`;
  }

  message += `\n✨ _Mensagem enviada via formulário de agendamento do site da Horrana._`;

  return {
    url: `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    rawText: message,
  };
}
