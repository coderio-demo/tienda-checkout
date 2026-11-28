import { describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { products } from '../src/data/products';
import { buildOrderLines } from '../src/pricing/orderLines';
import { priceLines } from '../src/pricing/priceLines';

const fixed = coupons.find((c) => c.code === 'AHORRA10')!;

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
});
