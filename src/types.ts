export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  sales: number;
  rating: number;
  stock: number;
  tags: string[];
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  sku: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  detail: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  createdAt: number;
  address: Address | null;
}

export type PageName = 'home' | 'search' | 'cart' | 'profile' | 'detail' | 'checkout' | 'orders' | 'addresses';
