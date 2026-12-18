import { describe, expect, it } from 'vitest';
import { OrderRepository } from '../src/orderRepository';
import { OrderService } from '../src/orderService';
import { createTestDb } from './setup/db';
import { buildOrder } from './factories/order.factory';

describe('OrderService (integration)', () => {
  it('cancels a pending order', () => {
    const db = createTestDb({ orders: [buildOrder({ id: 100, status: 'pending' })] });
    const service = new OrderService(new OrderRepository(db));
    service.cancelOrder(100);
    expect(service.getOrder(100, 1)?.status).toBe('cancelled');
  });
});
