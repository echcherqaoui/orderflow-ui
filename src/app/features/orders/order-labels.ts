const STATUS_LABELS: Readonly<Record<string, string>> = {
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const REASON_LABELS: Readonly<Record<string, string>> = {
  PAYMENT_TIMEOUT: 'Payment timed out',
};

/** Fallback for enum values not seen yet: PAYMENT_TIMEOUT -> "Payment timeout" */
export function humanize(value: string): string {
  const text = value.replaceAll('_', ' ').toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const statusLabel = (status: string): string => STATUS_LABELS[status] ?? humanize(status);

export const reasonLabel = (reason: string): string | null =>
  reason === 'NONE' ? null : (REASON_LABELS[reason] ?? humanize(reason));
