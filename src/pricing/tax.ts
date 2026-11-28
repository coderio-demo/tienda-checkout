import type { Coupon } from '../types';
import { roundMoney } from './money';

export const IGV_RATE = 0.18;

export function taxFor(base: number): number {
  return roundMoney(base * IGV_RATE);
}

export function taxableAmount(coupon: Coupon | null, subtotal: number, discount: number): number {
  if (coupon && coupon.funding === 'brand') return subtotal;
  return roundMoney(subtotal - discount);
}
