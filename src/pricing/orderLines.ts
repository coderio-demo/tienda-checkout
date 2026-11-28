import type { Coupon, OrderLine, PricedLine } from '../types';
import { allocateLineDiscounts } from './discount';
import { roundMoney, sumMoney } from './money';
import { taxFor } from './tax';

export function buildOrderLines(lines: PricedLine[], coupon: Coupon | null): OrderLine[] {
  const discounts = allocateLineDiscounts(coupon, lines);
  const nets = lines.map((line, index) => roundMoney(line.gross - discounts[index]));
  const taxableBases = lines.map((line, index) =>
    coupon?.funding === 'brand' ? line.gross : nets[index],
  );
  const taxableTotal = sumMoney(taxableBases);
  const taxCents = Math.round(taxFor(taxableTotal) * 100);
  let allocatedTaxCents = 0;
  const taxes = taxableBases.map((base, index) => {
    if (index === taxableBases.length - 1) {
      return (taxCents - allocatedTaxCents) / 100;
    }
    if (taxableTotal === 0) return 0;

    const lineTaxCents = Math.floor((taxCents * base) / taxableTotal);
    allocatedTaxCents += lineTaxCents;
    return lineTaxCents / 100;
  });

  return lines.map((line, index) => {
    const discount = discounts[index];
    const net = nets[index];
    const tax = taxes[index];
    return { ...line, discount, net, tax, total: roundMoney(net + tax) };
  });
}

export function sumOrderLines(lines: OrderLine[]): number {
  return sumMoney(lines.map((line) => line.total));
}
