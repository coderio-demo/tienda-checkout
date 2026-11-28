export type Category = 'audio' | 'accesorios' | 'hogar' | 'oficina';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type CouponKind = 'percent' | 'fixed';
export type CouponFunding = 'store' | 'brand';

export interface Coupon {
  code: string;
  label: string;
  kind: CouponKind;
  value: number;
  funding: CouponFunding;
  minSubtotal: number;
}

export interface PricedLine {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  gross: number;
}

export interface OrderLine extends PricedLine {
  discount: number;
  net: number;
  tax: number;
  total: number;
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  taxableBase: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface Order {
  id: string;
  createdAt: string;
  couponCode: string | null;
  lines: OrderLine[];
  shipping: number;
  chargedTotal: number;
}
