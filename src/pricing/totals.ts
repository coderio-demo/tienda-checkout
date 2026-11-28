import type { CartTotals, Coupon, PricedLine } from '../types';
import { orderDiscount } from './discount';
import { roundMoney, sumMoney } from './money';
import { shippingFor } from './shipping';
import { taxableAmount, taxFor } from './tax';

export function summarizeCart(lines: PricedLine[], coupon: Coupon | null): CartTotals {
  const subtotal = sumMoney(lines.map((line) => line.gross));
  const discount = orderDiscount(coupon, subtotal);
  const taxableBase = taxableAmount(coupon, subtotal, discount);
  const tax = taxFor(taxableBase);
  const shipping = shippingFor(subtotal);
  const total = roundMoney(subtotal - discount + tax + shipping);
  return { subtotal, discount, taxableBase, tax, shipping, total };
}
