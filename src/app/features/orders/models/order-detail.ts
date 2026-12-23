export interface OrderDetail {
  readonly id: string;
  readonly status: string;
  readonly currentSagaStep: string;
  readonly cancellationReason: string;
  readonly refundStatus: string | null;
  readonly inventoryReleaseStatus: string | null;
  readonly totalAmountCents: number;
  readonly itemIds: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
}
