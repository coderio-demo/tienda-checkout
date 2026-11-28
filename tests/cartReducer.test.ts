import { describe, expect, it } from 'vitest';
import { cartReducer, initialCartState } from '../src/cart/cartReducer';

describe('cartReducer', () => {
  it('adds a new product', () => {
    const state = cartReducer(initialCartState, { type: 'add', productId: 'a' });
    expect(state.items).toEqual([{ productId: 'a', quantity: 1 }]);
  });

  it('accumulates quantities of the same product', () => {
    let state = cartReducer(initialCartState, { type: 'add', productId: 'a', quantity: 2 });
    state = cartReducer(state, { type: 'add', productId: 'a', quantity: 3 });
    expect(state.items[0].quantity).toBe(5);
  });

  it('caps the quantity per line', () => {
    const state = cartReducer(initialCartState, { type: 'add', productId: 'a', quantity: 500 });
    expect(state.items[0].quantity).toBe(99);
  });

  it('removes a line when the quantity drops to zero', () => {
    let state = cartReducer(initialCartState, { type: 'add', productId: 'a' });
    state = cartReducer(state, { type: 'setQuantity', productId: 'a', quantity: 0 });
    expect(state.items).toEqual([]);
  });

  it('normalizes coupon codes and clears them', () => {
    let state = cartReducer(initialCartState, { type: 'applyCoupon', code: ' ahorra10 ' });
    expect(state.couponCode).toBe('AHORRA10');
    state = cartReducer(state, { type: 'clearCoupon' });
    expect(state.couponCode).toBeNull();
  });
});
