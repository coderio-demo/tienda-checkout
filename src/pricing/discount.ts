import type { Coupon, PricedLine } from '../types';
import { roundMoney, sumMoney } from './money';

export function isCouponEligible(coupon: Coupon, subtotal: number): boolean {
  return subtotal >= coupon.minSubtotal;
}

export function orderDiscount(coupon: Coupon | null, subtotal: number): number {
  if (!coupon || !isCouponEligible(coupon, subtotal)) return 0;
  if (coupon.kind === 'percent') {
    return roundMoney((subtotal * coupon.value) / 100);
  }
  return Math.min(coupon.value, subtotal);
}

export function allocateLineDiscounts(coupon: Coupon | null, lines: PricedLine[]): number[] {
  const subtotal = sumMoney(lines.map((line) => line.gross));
  if (!coupon || !isCouponEligible(coupon, subtotal)) return lines.map(() => 0);

  const totalCents = Math.round(orderDiscount(coupon, subtotal) * 100);
  const subtotalCents = Math.round(subtotal * 100);
  let remainingCents = totalCents;
  return lines.map((line, index) => {
    if (index === lines.length - 1) return remainingCents / 100;
    const lineCents = Math.round(line.gross * 100);
    const shareCents = Math.round((totalCents * lineCents) / subtotalCents);
    remainingCents -= shareCents;
    return shareCents / 100;
  });
}
