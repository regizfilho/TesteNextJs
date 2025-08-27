export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category?: string;
  stock?: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PurchaseHistory {
  id: number;
  products: Product[];
  total: number;
  date: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}