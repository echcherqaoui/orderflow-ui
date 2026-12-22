export interface MyOrder {
  readonly id: string;
  readonly status: string;
  readonly cancellationReason: string;
  readonly totalAmountCents: number;
  readonly itemCount: number;
  readonly createdAt: string; // ISO instant
}
