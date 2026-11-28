import type { CartItem, PricedLine, Product } from '../types';
import { roundMoney } from './money';

export function priceLines(items: CartItem[], catalog: Product[]): PricedLine[] {
  const lines: PricedLine[] = [];
  for (const item of items) {
    const product = catalog.find((candidate) => candidate.id === item.productId);
    if (!product || item.quantity <= 0) continue;
    lines.push({
      productId: product.id,
      name: product.name,
      quantity: item.quantity,
      unitPrice: product.price,
      gross: roundMoney(product.price * item.quantity),
    });
  }
  return lines;
}
