import type { CartTotals, Coupon, PricedLine } from '../types';
import { buildOrderLines, sumOrderLines } from './orderLines';
import { roundMoney, sumMoney } from './money';
import { shippingFor } from './shipping';

export function summarizeCart(lines: PricedLine[], coupon: Coupon | null): CartTotals {
  const subtotal = sumMoney(lines.map((line) => line.gross));
  const orderLines = buildOrderLines(lines, coupon);
  const discount = sumMoney(orderLines.map((line) => line.discount));
  const taxableBase = sumMoney(
    orderLines.map((line) => (coupon?.funding === 'brand' ? line.gross : line.net)),
  );
  const tax = sumMoney(orderLines.map((line) => line.tax));
  const shipping = shippingFor(subtotal);
  const total = roundMoney(sumOrderLines(orderLines) + shipping);
  return { subtotal, discount, taxableBase, tax, shipping, total };
}
