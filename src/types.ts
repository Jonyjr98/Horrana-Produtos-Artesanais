export interface Product {
  id: string;
  name: string;
  category: 'paes' | 'recheados' | 'doces';
  categoryLabel: string;
  price: number;
  description: string;
  weightOrPortion: string;
  fermentationTime?: string;
  badge?: string;
  imageUrl?: string;
  ingredients: string[];
  visualTheme: {
    bgGradient: string;
    crustAccent: string;
    crumbTone: string;
    iconType: 'bread' | 'stuffed' | 'cake' | 'basket';
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface ScheduleData {
  customerName: string;
  customerPhone: string;
  fulfillmentType: 'retirada' | 'entrega';
  date: string;
  timeSlot: string;
  address?: string;
  notes?: string;
  customProductRequest?: string;
}
