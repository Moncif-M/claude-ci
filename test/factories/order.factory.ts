import type { Order, OrderItem } from '../../src/types';

export function buildItem(overrides: Partial<OrderItem> = {}): OrderItem {
  return { sku: 'SKU-1', price: 10, quantity: 1, ...overrides };
}

export function buildOrder(overrides: Partial<Order> = {}): Order {
  return { id: 1, userId: 1, status: 'pending', items: [buildItem()], ...overrides };
}
