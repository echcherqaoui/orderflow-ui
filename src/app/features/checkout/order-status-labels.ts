export const ORDER_STATUS_LABELS: Readonly<Record<string, string>> = {
  ORDER_CREATED: 'Order created',
  PAYMENT_READY: 'Waiting for payment',
  PAYMENT_SESSION_ACTIVE: 'Waiting for payment',
  INVENTORY_CONFIRMED_PROVISIONING: 'Preparing your licenses…',
  PROVISIONING_FAILED_REVERSING: 'Something went wrong, reversing…',
  ORDER_FAILED_OUT_OF_STOCK_REFUNDING: 'Out of stock, refunding…',
  ORDER_CONFIRMED: 'Order confirmed',
  PAYMENT_FAILED: 'Payment failed',
  ORDER_CANCELLED: 'Order cancelled',
  ORDER_FAILED_OUT_OF_STOCK_REFUNDED: 'Out of stock, refunded',
  ORDER_FAILED_REFUND_FAILED: 'Refund failed, support notified',
};
