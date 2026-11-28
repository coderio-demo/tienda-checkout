import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it } from 'vitest';
import { coupons } from '../src/data/coupons';
import { products } from '../src/data/products';
import { Confirmation } from '../src/components/Confirmation';
import { clearOrders, getOrder } from '../src/orders/orderStore';
import { placeOrder } from '../src/orders/placeOrder';
import { priceLines } from '../src/pricing/priceLines';
import { sumMoney } from '../src/pricing/money';
import { summarizeCart } from '../src/pricing/totals';

const cart = [
  { productId: 'aud-001', quantity: 3 },
  { productId: 'acc-014', quantity: 7 },
];

describe('conciliación del resumen, confirmación y cobro', () => {
  beforeEach(() => clearOrders());

  it.each([
    {
      scenario: 'PY-133 - Cupón porcentual financiado por la tienda',
      couponCode: 'BIENVENIDA15',
      tax: 13.83,
      lineTotal: 90.69,
      chargedTotal: 103.19,
    },
    {
      scenario: 'PY-133 - Cupón porcentual financiado por la marca',
      couponCode: 'MARCA20',
      tax: 16.28,
      lineTotal: 88.62,
      chargedTotal: 101.12,
    },
    {
      scenario: 'PY-133 - Cupón de importe fijo',
      couponCode: 'AHORRA10',
      tax: 14.48,
      lineTotal: 94.9,
      chargedTotal: 107.4,
    },
  ])('$scenario', ({ couponCode, tax, lineTotal, chargedTotal }) => {
    const coupon = coupons.find(({ code }) => code === couponCode)!;
    const summary = summarizeCart(priceLines(cart, products), coupon);
    const order = placeOrder(cart, couponCode);

    expect(order.lines.map(({ name, quantity }) => [name, quantity])).toEqual([
      ['Audífonos Bluetooth Pulse', 3],
      ['Cable USB-C trenzado 1 m', 7],
    ]);
    expect(summary.tax).toBe(tax);
    expect(sumMoney(order.lines.map(({ tax: lineTax }) => lineTax))).toBe(tax);
    expect(sumMoney(order.lines.map(({ total }) => total))).toBe(lineTotal);
    expect(order.shipping).toBe(12.5);
    expect(order.chargedTotal).toBe(chargedTotal);
    expect(order.chargedTotal).toBe(sumMoney([
      sumMoney(order.lines.map(({ total }) => total)),
      order.shipping,
    ]));
    expect(getOrder(order.id)).toEqual(order);

    const confirmation = renderToStaticMarkup(
      createElement(Confirmation, { order, onBack: () => undefined }),
    );
    expect(confirmation.match(/\d+[,.]\d{2}/g) ?? []).toHaveLength(10);
    expect(confirmation).toMatch(/12[,.]50/);
  });
});
