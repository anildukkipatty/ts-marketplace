import { describe, it, expect } from "vitest";
import { isPayable, totalPaidInCurrency, type Order } from "./order";
import { OrderStore } from "./store";

function makeOrder(partial: Partial<Order> = {}): Order {
  return {
    id: "ord_1",
    customerEmail: "a@b.com",
    amount: 100,
    currency: "GBP",
    status: "awaiting_payment",
    createdAt: new Date().toISOString(),
    ...partial,
  };
}

describe("order rules", () => {
  it("is payable when awaiting payment with a positive amount", () => {
    expect(isPayable(makeOrder())).toBe(true);
  });

  it("is not payable once paid", () => {
    expect(isPayable(makeOrder({ status: "paid" }))).toBe(false);
  });

  it("is not payable with a zero amount", () => {
    expect(isPayable(makeOrder({ amount: 0 }))).toBe(false);
  });

  it("totals only paid orders in the requested currency", () => {
    const orders = [
      makeOrder({ id: "1", amount: 100, currency: "GBP", status: "paid" }),
      makeOrder({ id: "2", amount: 50, currency: "GBP", status: "paid" }),
      makeOrder({ id: "3", amount: 999, currency: "USD", status: "paid" }),
      makeOrder({ id: "4", amount: 20, currency: "GBP", status: "awaiting_payment" }),
    ];
    expect(totalPaidInCurrency(orders, "GBP")).toBe(150);
  });
});

describe("OrderStore", () => {
  it("creates orders awaiting payment and can mark them paid", () => {
    const store = new OrderStore();
    const order = store.create({ customerEmail: "x@y.com", amount: 42, currency: "GBP" });
    expect(order.status).toBe("awaiting_payment");
    store.markPaid(order.id);
    expect(store.get(order.id)?.status).toBe("paid");
  });
});
