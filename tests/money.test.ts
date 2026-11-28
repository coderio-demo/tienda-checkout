import { describe, expect, it } from 'vitest';
import { roundMoney, sumMoney } from '../src/pricing/money';

describe('money', () => {
  it('rounds to two decimals', () => {
    expect(roundMoney(10.126)).toBe(10.13);
    expect(roundMoney(10.124)).toBe(10.12);
  });

  it('sums values keeping two decimals', () => {
    expect(sumMoney([0.1, 0.2])).toBe(0.3);
    expect(sumMoney([])).toBe(0);
  });
});
