import type { Order, NewOrderInput } from "./order";

export class OrderStore {
  private orders = new Map<string, Order>();
  private seq = 1000;

  create(input: NewOrderInput): Order {
    const id = `ord_${this.seq++}`;
    const order: Order = {
      id,
      customerEmail: input.customerEmail,
      amount: input.amount,
      currency: input.currency,
      status: "awaiting_payment",
      createdAt: new Date().toISOString(),
    };
    this.orders.set(id, order);
    return order;
  }

  get(id: string): Order | undefined {
    return this.orders.get(id);
  }

  markPaid(id: string): Order | undefined {
    const order = this.orders.get(id);
    if (!order) return undefined;
    order.status = "paid";
    return order;
  }

  all(): Order[] {
    return [...this.orders.values()];
  }
}
