import { beforeEach, describe, expect, it } from 'vitest';
import { OrderRepository } from '../src/orderRepository';
import { createTestDb } from './setup/db';
import { buildOrder } from './factories/order.factory';
import { buildUser } from './factories/user.factory';

describe('OrderRepository (integration)', () => {
  let repo: OrderRepository;

  beforeEach(() => {
    const db = createTestDb({
      users: [buildUser({ id: 1, email: 'alice@example.com' })],
      orders: [buildOrder({ id: 100, userId: 1 })],
    });
    repo = new OrderRepository(db);
  });

  it('finds a user by email', () => {
    expect(repo.findUserByEmail('alice@example.com')?.id).toBe(1);
  });

  it('finds an order by id', () => {
    expect(repo.findOrderById(100)?.items).toHaveLength(1);
  });
});
