export type OrderStatus = "awaiting_payment" | "paid" | "cancelled";

export interface Order {
  id: string;
  customerEmail: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
}

export interface NewOrderInput {
  customerEmail: string;
  amount: number;
  currency: string;
}

export function isPayable(order: Order): boolean {
  return order.status === "awaiting_payment" && order.amount > 0;
}

export function totalPaidInCurrency(orders: Order[], currency: string): number {
  return orders
    .filter((o) => o.currency === currency && o.status === "paid")
    .reduce((sum, o) => sum + o.amount, 0);
}
