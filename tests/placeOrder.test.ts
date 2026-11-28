import { beforeEach, describe, expect, it } from 'vitest';
import { clearOrders, getOrder } from '../src/orders/orderStore';
import { EmptyCartError, placeOrder } from '../src/orders/placeOrder';

describe('placeOrder', () => {
  beforeEach(() => clearOrders());

  it('rejects an empty cart', () => {
    expect(() => placeOrder([], null)).toThrow(EmptyCartError);
  });

  it('stores the order and charges the cart total', () => {
    const order = placeOrder([{ productId: 'ofi-003', quantity: 5 }], null);
    expect(getOrder(order.id)).toEqual(order);
    expect(order.chargedTotal).toBe(60.88);
    expect(order.lines).toHaveLength(1);
  });
});
