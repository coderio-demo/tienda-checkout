import { findCoupon } from '../data/coupons';
import { products } from '../data/products';
import { priceLines, summarizeCart } from '../pricing';
import type { CartTotals, Coupon, PricedLine } from '../types';
import type { CartState } from './cartReducer';

export function selectCoupon(state: CartState): Coupon | null {
  return state.couponCode ? (findCoupon(state.couponCode) ?? null) : null;
}

export function selectLines(state: CartState): PricedLine[] {
  return priceLines(state.items, products);
}

export function selectTotals(state: CartState): CartTotals {
  return summarizeCart(selectLines(state), selectCoupon(state));
}

export function selectItemCount(state: CartState): number {
  return state.items.reduce((acc, item) => acc + item.quantity, 0);
}
