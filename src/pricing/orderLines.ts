import type { Coupon, OrderLine, PricedLine } from '../types';
import { allocateLineDiscounts } from './discount';
import { roundMoney, sumMoney } from './money';
import { taxFor } from './tax';

export function buildOrderLines(lines: PricedLine[], coupon: Coupon | null): OrderLine[] {
  const discounts = allocateLineDiscounts(coupon, lines);
  return lines.map((line, index) => {
    const discount = discounts[index];
    const net = roundMoney(line.gross - discount);
    const tax = taxFor(net);
    return { ...line, discount, net, tax, total: roundMoney(net + tax) };
  });
}

export function sumOrderLines(lines: OrderLine[]): number {
  return sumMoney(lines.map((line) => line.total));
}
