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
  if (totalCents === 0 || subtotalCents === 0) return lines.map(() => 0);

  const lineCents = lines.map((line) => Math.round(line.gross * 100));
  const shares = lineCents.map((grossCents) => {
    const exactShare = (totalCents * grossCents) / subtotalCents;
    const cents = Math.floor(exactShare);
    return { cents, remainder: exactShare - cents };
  });
  const allocations = shares.map((share) => share.cents);
  const lastIndex = allocations.length - 1;
  let lastCents = totalCents - allocations.slice(0, lastIndex).reduce((sum, cents) => sum + cents, 0);

  if (lastCents > lineCents[lastIndex]) {
    let excessCents = lastCents - lineCents[lastIndex];
    const earlierLines = shares
      .slice(0, lastIndex)
      .map((share, index) => ({ index, remainder: share.remainder }))
      .sort((a, b) => b.remainder - a.remainder);

    for (const { index } of earlierLines) {
      if (excessCents === 0) break;
      if (allocations[index] < lineCents[index]) {
        allocations[index] += 1;
        excessCents -= 1;
      }
    }
    lastCents = totalCents - allocations.slice(0, lastIndex).reduce((sum, cents) => sum + cents, 0);
  }

  allocations[lastIndex] = lastCents;
  return allocations.map((cents) => cents / 100);
}
