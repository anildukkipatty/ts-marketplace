import express, { type Request, type Response } from "express";
import { loadConfig } from "./config";
import { OrderStore } from "./orders/store";
import { CheckoutService } from "./payments/checkout";
import { FakeProvider } from "./payments/provider";
import { InvoiceBook } from "./invoices/invoice";

const config = loadConfig();
const app = express();
app.use(express.json());

const orders = new OrderStore();
const invoices = new InvoiceBook();
const checkout = new CheckoutService(orders, new FakeProvider());

app.post("/checkout", (req: Request, res: Response) => {
  const { customerEmail, amount, currency } = req.body ?? {};
  if (!customerEmail || typeof amount !== "number" || !currency) {
    res.status(400).json({ error: "customerEmail, numeric amount, and currency are required" });
    return;
  }
  checkout
    .checkout({ customerEmail, amount, currency })
    .then((order) => res.status(201).json({ order }))
    .catch((err: unknown) => res.status(422).json({ error: (err as Error).message }));
});

app.get("/orders/:id", (req: Request, res: Response) => {
  const order = orders.get(req.params.id);
  if (!order) {
    res.status(404).json({ error: "order not found" });
    return;
  }
  res.json({ order });
});

app.post("/invoices", (req: Request, res: Response) => {
  const { customerEmail, amount, currency } = req.body ?? {};
  if (!customerEmail || typeof amount !== "number") {
    res.status(400).json({ error: "customerEmail and a numeric amount are required" });
    return;
  }
  const invoice = invoices.create(customerEmail, amount, currency ?? config.defaultCurrency);
  res.status(201).json({ invoice });
});

// Send an invoice to the customer so they can pay it out-of-band.
app.post("/invoices/:id/send", (req: Request, res: Response) => {
  const invoice = invoices.send(req.params.id);
  if (!invoice) {
    res.status(404).json({ error: "invoice not found" });
    return;
  }
  res.json({ invoice });
});

app.listen(config.port, () => {
  console.log(`marketplace api listening on :${config.port}`);
});
