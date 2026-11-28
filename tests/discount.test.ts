import { describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { allocateLineDiscounts, isCouponEligible, orderDiscount } from '../src/pricing/discount';
import { sumMoney } from '../src/pricing/money';
import type { PricedLine } from '../src/types';

const percent = coupons.find((c) => c.code === 'BIENVENIDA15')!;
const brand = coupons.find((c) => c.code === 'MARCA20')!;
const fixed = coupons.find((c) => c.code === 'AHORRA10')!;

function line(productId: string, gross: number): PricedLine {
  return { productId, name: productId, quantity: 1, unitPrice: gross, gross };
}

describe('discount', () => {
  it('checks the minimum subtotal', () => {
    expect(isCouponEligible(fixed, 79.99)).toBe(false);
    expect(isCouponEligible(fixed, 80)).toBe(true);
  });

  it('gives no discount without a coupon', () => {
    expect(orderDiscount(null, 100)).toBe(0);
    expect(allocateLineDiscounts(null, [line('a', 100)])).toEqual([0]);
  });

  it('applies a percentage to a single line', () => {
    expect(allocateLineDiscounts(percent, [line('a', 100)])).toEqual([15]);
    expect(orderDiscount(brand, 100)).toBe(20);
  });

  it('allocates a percentage discount proportionally in cents', () => {
    const lines = [line('a', 59.97), line('b', 30.45)];
    const parts = allocateLineDiscounts(percent, lines);

    expect(parts).toEqual([8.99, 4.57]);
    expect(sumMoney(parts)).toBe(orderDiscount(percent, 90.42));
  });

  it('ignores a coupon below its minimum', () => {
    expect(orderDiscount(brand, 40)).toBe(0);
    expect(allocateLineDiscounts(brand, [line('a', 40)])).toEqual([0]);
  });

  it('splits a fixed coupon so the parts add up to the coupon value', () => {
    const parts = allocateLineDiscounts(fixed, [line('a', 60), line('b', 40), line('c', 30)]);
    expect(parts.reduce((acc, v) => acc + v, 0)).toBeCloseTo(10, 10);
    expect(sumMoney(parts)).toBe(orderDiscount(fixed, 130));
  });
});
