import { describe, expect, it } from 'vitest';
import { products } from '../src/data/products';
import { priceLines } from '../src/pricing/priceLines';

describe('priceLines', () => {
  it('multiplies the unit price by the quantity', () => {
    const [line] = priceLines([{ productId: 'acc-014', quantity: 7 }], products);
    expect(line.gross).toBe(30.45);
    expect(line.unitPrice).toBe(4.35);
  });

  it('skips unknown products and empty quantities', () => {
    const lines = priceLines(
      [
        { productId: 'nope', quantity: 2 },
        { productId: 'acc-014', quantity: 0 },
      ],
      products,
    );
    expect(lines).toEqual([]);
  });
});
