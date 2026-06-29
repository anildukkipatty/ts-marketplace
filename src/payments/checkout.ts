import type { OrderStore } from "../orders/store";
import { type NewOrderInput, type Order, isPayable } from "../orders/order";
import type { PaymentProvider } from "./provider";

export class CheckoutService {
  constructor(
    private readonly store: OrderStore,
    private readonly provider: PaymentProvider,
  ) {}

  async checkout(input: NewOrderInput): Promise<Order> {
    const order = this.store.create(input);
    if (!isPayable(order)) {
      throw new Error(`order ${order.id} is not payable`);
    }
    // TODO: replace FakeProvider with a real payment integration so money
    // actually moves. Right now the charge is simulated.
    const result = await this.provider.charge({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      customerEmail: order.customerEmail,
    });
    if (result.status === "succeeded") {
      this.store.markPaid(order.id);
    }
    return this.store.get(order.id) ?? order;
  }
}
