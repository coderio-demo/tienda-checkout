import { describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { products } from '../src/data/products';
import { buildOrderLines } from '../src/pricing/orderLines';
import { priceLines } from '../src/pricing/priceLines';
import { sumMoney } from '../src/pricing/money';

const fixed = coupons.find((c) => c.code === 'AHORRA10')!;
const reconciliationItems = [
  { productId: 'aud-001', quantity: 3 },
  { productId: 'acc-014', quantity: 7 },
];

describe('buildOrderLines', () => {
  it('computes tax per line without a coupon', () => {
    const lines = priceLines([{ productId: 'ofi-003', quantity: 5 }], products);
    const [line] = buildOrderLines(lines, null);
    expect(line.discount).toBe(0);
    expect(line.net).toBe(41);
    expect(line.tax).toBe(7.38);
    expect(line.total).toBe(48.38);
  });

  it('spreads a fixed coupon over the lines', () => {
    const lines = priceLines(
      [
        { productId: 'hog-007', quantity: 1 },
        { productId: 'ofi-009', quantity: 1 },
      ],
      products,
    );
    const built = buildOrderLines(lines, fixed);
    const discount = built.reduce((acc, l) => acc + l.discount, 0);
    expect(discount).toBeCloseTo(10, 10);
  });

  it.each([
    { coupon: coupons.find((c) => c.code === 'BIENVENIDA15')!, tax: 13.83, lineTotal: 90.69 },
    { coupon: coupons.find((c) => c.code === 'MARCA20')!, tax: 16.28, lineTotal: 88.62 },
    { coupon: fixed, tax: 14.48, lineTotal: 94.9 },
  ])('reconciles taxes and line totals for $coupon.code', ({ coupon, tax, lineTotal }) => {
    const priced = priceLines(reconciliationItems, products);
    const lines = buildOrderLines(priced, coupon);

    expect(lines).toHaveLength(2);
    expect(lines.map((line) => [line.name, line.quantity])).toEqual([
      ['Audífonos Bluetooth Pulse', 3],
      ['Cable USB-C trenzado 1 m', 7],
    ]);
    expect(sumMoney(lines.map((line) => line.tax))).toBe(tax);
    expect(sumMoney(lines.map((line) => line.total))).toBe(lineTotal);
  });
});
