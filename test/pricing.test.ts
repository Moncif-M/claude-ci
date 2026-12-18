import { describe, expect, it } from 'vitest';
import { applyDiscount, calculateTotal } from '../src/pricing';
import { buildItem } from './factories/order.factory';

describe('pricing', () => {
  it('sums price * quantity', () => {
    const items = [buildItem({ price: 10, quantity: 2 }), buildItem({ price: 5, quantity: 1 })];
    expect(calculateTotal(items)).toBe(25);
  });

  it('applies a percentage discount', () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });
});
