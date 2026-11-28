import { describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { products } from '../src/data/products';
import { sumMoney } from '../src/pricing/money';
import { buildOrderLines, sumOrderLines } from '../src/pricing/orderLines';
import { priceLines } from '../src/pricing/priceLines';
import { summarizeCart } from '../src/pricing/totals';

const fixed = coupons.find((c) => c.code === 'AHORRA10')!;
const reconciliationItems = [
  { productId: 'aud-001', quantity: 3 },
  { productId: 'acc-014', quantity: 7 },
];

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

  it.each([
    { coupon: coupons.find((c) => c.code === 'BIENVENIDA15')!, tax: 13.83, discount: 13.56, lineTotal: 90.69 },
    { coupon: coupons.find((c) => c.code === 'MARCA20')!, tax: 16.28, discount: 18.08, lineTotal: 88.62 },
    { coupon: fixed, tax: 14.48, discount: 10, lineTotal: 94.9 },
  ])('summarizes the reconciled lines for $coupon.code', ({ coupon, tax, discount, lineTotal }) => {
    const priced = priceLines(reconciliationItems, products);
    const totals = summarizeCart(priced, coupon);
    const lines = buildOrderLines(priced, coupon);

    expect(totals.subtotal).toBe(90.42);
    expect(totals.discount).toBe(discount);
    expect(totals.tax).toBe(tax);
    expect(totals.tax).toBe(sumMoney(lines.map((line) => line.tax)));
    expect(totals.shipping).toBe(12.5);
    expect(totals.total).toBe(lineTotal + 12.5);
    expect(totals.total).toBe(sumOrderLines(lines) + totals.shipping);
  });
});
