import { beforeEach, describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { products } from '../src/data/products';
import { clearOrders, getOrder } from '../src/orders/orderStore';
import { EmptyCartError, placeOrder } from '../src/orders/placeOrder';
import { sumMoney } from '../src/pricing/money';
import { priceLines } from '../src/pricing/priceLines';
import { summarizeCart } from '../src/pricing/totals';

const reconciliationItems = [
  { productId: 'aud-001', quantity: 3 },
  { productId: 'acc-014', quantity: 7 },
];

describe('placeOrder', () => {
  beforeEach(() => clearOrders());

  it('rejects an empty cart', () => {
    expect(() => placeOrder([], null)).toThrow(EmptyCartError);
  });

  it('stores the order and charges the cart total', () => {
    const order = placeOrder([{ productId: 'ofi-003', quantity: 5 }], null);
    expect(getOrder(order.id)).toEqual(order);
    expect(order.chargedTotal).toBe(60.88);
    expect(order.lines).toHaveLength(1);
  });

  it.each([
    { code: 'BIENVENIDA15', tax: 13.83, lineTotal: 90.69, chargedTotal: 103.19 },
    { code: 'MARCA20', tax: 16.28, lineTotal: 88.62, chargedTotal: 101.12 },
    { code: 'AHORRA10', tax: 14.48, lineTotal: 94.9, chargedTotal: 107.4 },
  ])('stores a reconciled order for $code', ({ code, tax, lineTotal, chargedTotal }) => {
    const order = placeOrder(reconciliationItems, code);
    const coupon = coupons.find((candidate) => candidate.code === code) ?? null;
    const summary = summarizeCart(priceLines(reconciliationItems, products), coupon);

    expect(order.lines).toHaveLength(2);
    expect(order.lines.map((line) => [line.name, line.quantity])).toEqual([
      ['Audífonos Bluetooth Pulse', 3],
      ['Cable USB-C trenzado 1 m', 7],
    ]);
    expect(sumMoney(order.lines.map((line) => line.tax))).toBe(tax);
    expect(summary.tax).toBe(sumMoney(order.lines.map((line) => line.tax)));
    expect(sumMoney(order.lines.map((line) => line.total))).toBe(lineTotal);
    expect(order.shipping).toBe(12.5);
    expect(order.chargedTotal).toBe(chargedTotal);
    expect(order.chargedTotal).toBe(sumMoney([lineTotal, order.shipping]));
  });
});
