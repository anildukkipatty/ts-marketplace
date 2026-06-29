import { describe, it, expect } from "vitest";
import { CheckoutService } from "./checkout";
import { OrderStore } from "../orders/store";
import { FakeProvider, type PaymentProvider, type PaymentResult } from "./provider";

describe("CheckoutService", () => {
  it("marks an order paid when the provider succeeds", async () => {
    const store = new OrderStore();
    const checkout = new CheckoutService(store, new FakeProvider());
    const order = await checkout.checkout({
      customerEmail: "buyer@example.com",
      amount: 4999,
      currency: "GBP",
    });
    expect(order.status).toBe("paid");
  });

  it("leaves an order unpaid when the provider does not succeed", async () => {
    const failing: PaymentProvider = {
      charge: (): Promise<PaymentResult> =>
        Promise.resolve({ reference: "r", status: "failed" }),
    };
    const store = new OrderStore();
    const checkout = new CheckoutService(store, failing);
    const order = await checkout.checkout({
      customerEmail: "buyer@example.com",
      amount: 100,
      currency: "GBP",
    });
    expect(order.status).toBe("awaiting_payment");
  });

  it("rejects a zero-amount order", async () => {
    const store = new OrderStore();
    const checkout = new CheckoutService(store, new FakeProvider());
    await expect(
      checkout.checkout({ customerEmail: "x@y.com", amount: 0, currency: "GBP" }),
    ).rejects.toThrow(/not payable/);
  });
});
