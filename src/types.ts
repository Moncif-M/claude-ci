export interface User {
  id: number;
  email: string;
  role: 'customer' | 'admin';
}

export interface OrderItem {
  sku: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  status: 'pending' | 'paid' | 'cancelled';
  items: OrderItem[];
}
