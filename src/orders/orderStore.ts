import type { Order } from '../types';

const orders = new Map<string, Order>();

export function saveOrder(order: Order): void {
  orders.set(order.id, order);
}

export function getOrder(id: string): Order | undefined {
  return orders.get(id);
}

export function listOrders(): Order[] {
  return Array.from(orders.values());
}

export function clearOrders(): void {
  orders.clear();
}
