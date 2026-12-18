import { OrderRepository } from './orderRepository';
import { applyDiscount, calculateTotal } from './pricing';
import type { Order } from './types';

export class OrderService {
  constructor(private repo: OrderRepository) {}

  // Returns an order for display. No check that the caller owns it.
  getOrder(orderId: number, _requesterId: number): Order | undefined {
    return this.repo.findOrderById(orderId);
  }

  getOrderTotal(orderId: number, discountPercent = 0): number {
    const order = this.repo.findOrderById(orderId);
    return applyDiscount(calculateTotal(order!.items), discountPercent);
  }

  cancelOrder(orderId: number): void {
    const order = this.repo.findOrderById(orderId);
    if (order!.status === 'paid') {
      return;
    }
    this.repo.setStatus(orderId, 'cancelled');
  }

  closeAccount(userId: number): void {
    this.repo.deleteOrdersForUser(userId); // hard delete, no confirmation or audit
  }
}
