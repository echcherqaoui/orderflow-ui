import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { finalize } from 'rxjs';
import { API_BASE_URL } from '@src/app/core/http/api-base-url';

export type SagaStatus =
  | 'ORDER_CREATED'
  | 'PAYMENT_READY'
  | 'PAYMENT_SESSION_ACTIVE'
  | 'INVENTORY_CONFIRMED_PROVISIONING'
  | 'PROVISIONING_FAILED_REVERSING'
  | 'ORDER_FAILED_OUT_OF_STOCK_REFUNDING'
  | 'ORDER_CONFIRMED'
  | 'PAYMENT_FAILED'
  | 'ORDER_CANCELLED'
  | 'ORDER_FAILED_OUT_OF_STOCK_REFUNDED'
  | 'ORDER_FAILED_REFUND_FAILED';

const TERMINAL: SagaStatus[] = [
  'ORDER_CONFIRMED',
  'PAYMENT_FAILED',
  'ORDER_CANCELLED',
  'ORDER_FAILED_OUT_OF_STOCK_REFUNDED',
  'ORDER_FAILED_REFUND_FAILED',
];

interface OrderEvent {
  status: SagaStatus;
  orderId?: string;
  paymentIntentId?: string;
  clientSecret?: string;
  expiresAt?: number; // epoch seconds
  reason?: string;
  message?: string;
}

class StreamStopped extends Error {}

@Service()
export class OrderStreamService {
  readonly status = signal<SagaStatus | null>(null);
  readonly orderId = signal<string | null>(null);
  readonly paymentIntentId = signal<string | null>(null);
  readonly clientSecret = signal<string | null>(null);
  readonly expiresAt = signal<number | null>(null);
  readonly detail = signal<string | null>(null);
  readonly error = signal<string | null>(null);
  readonly connectionLost = signal(false);
  readonly submitting = signal(false);
  readonly confirming = signal(false);
  readonly terminal = computed(() => {
    const s = this.status();
    return s !== null && TERMINAL.includes(s);
  });

  private readonly baseUrl = inject(API_BASE_URL);
  private readonly http = inject(HttpClient);
  private ctrl?: AbortController;

  async start(body: { cartId: string; userId: string; itemIds: string[] }) {
    if (this.submitting()) return; // second guard against double-click
    this.reset();
    this.ctrl = new AbortController();
    this.submitting.set(true);

    try {
      await fetchEventSource(`${this.baseUrl}/api/v1/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: this.ctrl.signal,
        openWhenHidden: true, // don't close/reopen on tab switch
        onopen: async (res) => {
          if (!res.ok) {
            // reservation failed, duplicate cart, validation...
            const err = await res.json().catch(() => null);
            throw new StreamStopped(err?.message ?? `Request failed (${res.status})`);
          }
        },
        onmessage: (ev) => {
          if (ev.event === 'order-status') this.apply(JSON.parse(ev.data) as OrderEvent);
        },
        onclose: () => {
          throw new StreamStopped();
        },
        onerror: (e) => {
          throw e;
        },
      });
    } catch (e) {
      if (this.terminal()) return;
      if (this.status() === null) {
        this.error.set(e instanceof Error && e.message ? e.message : 'Could not create the order.');
      } else {
        this.connectionLost.set(true); // order exists, UI must poll GET /orders/{id}
      }
    } finally {
      this.submitting.set(false);
    }
  }

  /** Mock payment: sends the intent id + secret received over SSE. The saga pushes the next status on the open stream. */
  confirm(paymentMethod = 'pm_card_PAYPAL'): void {
  const paymentIntentId = this.paymentIntentId();
  const clientSecret = this.clientSecret();
  if (!paymentIntentId || !clientSecret || this.confirming()) return;

  this.confirming.set(true);
  this.error.set(null);

  this.http
    .post(`/mock-stripe/payment_intents/${paymentIntentId}/confirm`, {
      clientSecret,
      paymentMethod,
    })
    .pipe(finalize(() => this.confirming.set(false)))
    .subscribe({
      error: () => this.error.set('Payment could not be submitted. Try again.'),
    });
}
  cancel() {
    this.ctrl?.abort();
  }

  private apply(ev: OrderEvent) {
    if (this.terminal()) return; // events can arrive out of order, terminal is final
    this.status.set(ev.status);
    if (ev.orderId) this.orderId.set(ev.orderId);
    if (ev.paymentIntentId) this.paymentIntentId.set(ev.paymentIntentId);
    if (ev.clientSecret) this.clientSecret.set(ev.clientSecret);
    if (ev.expiresAt) this.expiresAt.set(ev.expiresAt);
    this.detail.set(ev.reason ?? ev.message ?? null);
  }

  public reset() {
    this.status.set(null);
    this.orderId.set(null);
    this.paymentIntentId.set(null);
    this.clientSecret.set(null);
    this.expiresAt.set(null);
    this.detail.set(null);
    this.error.set(null);
    this.connectionLost.set(false);
    this.confirming.set(false);
  }
}
