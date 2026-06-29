import { describe, it, expect } from "vitest";
import { InvoiceBook } from "./invoice";

describe("InvoiceBook", () => {
  it("creates a draft invoice with a generated id", () => {
    const book = new InvoiceBook();
    const inv = book.create("c@d.com", 1200, "GBP");
    expect(inv.status).toBe("draft");
    expect(inv.id).toMatch(/^inv_/);
  });

  it("transitions an invoice to sent", () => {
    const book = new InvoiceBook();
    const inv = book.create("c@d.com", 1200, "GBP");
    expect(book.send(inv.id)?.status).toBe("sent");
  });

  it("returns undefined when sending an unknown invoice", () => {
    expect(new InvoiceBook().send("nope")).toBeUndefined();
  });
});
