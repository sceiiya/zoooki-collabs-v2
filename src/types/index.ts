export interface Product {
  id: number;
  collection: string;
  title: string;
  type: string;
  price: number;
  stocks: number;
  sold: number;
  description: string;
  image: string;
  artist: string;
  artistlink: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  products: Product[];
  total: number;
  status: 'pending' | 'paid' | 'cancelled';
  customerEmail?: string;
  customerName?: string;
  createdAt: string;
}
