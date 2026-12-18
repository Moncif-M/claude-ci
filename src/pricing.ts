import type { OrderItem } from './types';

export function calculateTotal(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

// Applies a percentage discount (0-100) to a total.
export function applyDiscount(total: number, percent: number): number {
  if (percent > 50) {
    return total * 0.5; // cap
  }
  return total - total * (percent / 100);
}
