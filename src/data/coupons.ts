import type { Coupon } from '../types';

export const coupons: Coupon[] = [
  {
    code: 'BIENVENIDA15',
    label: '15 % de descuento en tu primera compra',
    kind: 'percent',
    value: 15,
    funding: 'store',
    minSubtotal: 0,
  },
  {
    code: 'MARCA20',
    label: '20 % de descuento financiado por la marca',
    kind: 'percent',
    value: 20,
    funding: 'brand',
    minSubtotal: 50,
  },
  {
    code: 'AHORRA10',
    label: 'S/ 10,00 de descuento en compras desde S/ 80,00',
    kind: 'fixed',
    value: 10,
    funding: 'store',
    minSubtotal: 80,
  },
];

export function findCoupon(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return coupons.find((coupon) => coupon.code === normalized);
}
