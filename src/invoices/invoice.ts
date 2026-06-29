export type InvoiceStatus = "draft" | "sent" | "paid";

export interface Invoice {
  id: string;
  customerEmail: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
}

export class InvoiceBook {
  private invoices = new Map<string, Invoice>();
  private seq = 500;

  create(customerEmail: string, amount: number, currency: string): Invoice {
    const id = `inv_${this.seq++}`;
    const invoice: Invoice = { id, customerEmail, amount, currency, status: "draft" };
    this.invoices.set(id, invoice);
    return invoice;
  }

  get(id: string): Invoice | undefined {
    return this.invoices.get(id);
  }

  // Mark an invoice as sent to the customer.
  // TODO: actually deliver a payment request the customer can act on.
  send(id: string): Invoice | undefined {
    const invoice = this.invoices.get(id);
    if (!invoice) return undefined;
    invoice.status = "sent";
    return invoice;
  }
}
