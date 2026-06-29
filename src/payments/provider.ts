export interface PaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  customerEmail: string;
}

export interface PaymentResult {
  reference: string;
  status: "pending" | "succeeded" | "failed";
}

/**
 * The seam every payment integration plugs into. Today the only implementation
 * is FakeProvider; a real processor would implement this interface.
 */
export interface PaymentProvider {
  charge(request: PaymentRequest): Promise<PaymentResult>;
}

/**
 * Placeholder provider used until a real payment integration is wired in.
 * It pretends every charge succeeds immediately — fine for local dev, never production.
 */
export class FakeProvider implements PaymentProvider {
  charge(request: PaymentRequest): Promise<PaymentResult> {
    return Promise.resolve({ reference: `fake_${request.orderId}`, status: "succeeded" });
  }
}
