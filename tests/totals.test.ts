import { describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { products } from '../src/data/products';
import { priceLines } from '../src/pricing/priceLines';
import { summarizeCart } from '../src/pricing/totals';

const fixed = coupons.find((c) => c.code === 'AHORRA10')!;

describe('summarizeCart', () => {
  it('returns zeros for an empty cart', () => {
    expect(summarizeCart([], null)).toEqual({
      subtotal: 0,
      discount: 0,
      taxableBase: 0,
      tax: 0,
      shipping: 0,
      total: 0,
    });
  });

  it('adds IGV and shipping without a coupon', () => {
    const lines = priceLines([{ productId: 'ofi-003', quantity: 5 }], products);
    const totals = summarizeCart(lines, null);
    expect(totals.subtotal).toBe(41);
    expect(totals.tax).toBe(7.38);
    expect(totals.shipping).toBe(12.5);
    expect(totals.total).toBe(60.88);
  });

  it('gives free shipping on large carts', () => {
    const lines = priceLines([{ productId: 'aud-004', quantity: 3 }], products);
    const totals = summarizeCart(lines, null);
    expect(totals.subtotal).toBe(269.7);
    expect(totals.shipping).toBe(0);
  });

  it('applies a fixed coupon before tax', () => {
    const lines = priceLines([{ productId: 'hog-007', quantity: 2 }], products);
    const totals = summarizeCart(lines, fixed);
    expect(totals.subtotal).toBe(117);
    expect(totals.discount).toBe(10);
    expect(totals.tax).toBe(19.26);
    expect(totals.total).toBe(138.76);
  });
});
