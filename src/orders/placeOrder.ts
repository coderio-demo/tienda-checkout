import { findCoupon } from '../data/coupons';
import { products } from '../data/products';
import { buildOrderLines, priceLines, summarizeCart } from '../pricing';
import type { CartItem, Order } from '../types';
import { saveOrder } from './orderStore';

let sequence = 1000;

export class EmptyCartError extends Error {
  constructor() {
    super('El carrito está vacío');
  }
}

export function placeOrder(items: CartItem[], couponCode: string | null): Order {
  const priced = priceLines(items, products);
  if (priced.length === 0) throw new EmptyCartError();

  const coupon = couponCode ? (findCoupon(couponCode) ?? null) : null;
  const totals = summarizeCart(priced, coupon);

  sequence += 1;
  const order: Order = {
    id: `PED-${sequence}`,
    createdAt: new Date().toISOString(),
    couponCode: coupon ? coupon.code : null,
    lines: buildOrderLines(priced, coupon),
    shipping: totals.shipping,
    chargedTotal: totals.total,
  };
  saveOrder(order);
  return order;
}
