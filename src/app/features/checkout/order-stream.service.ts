import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { fetchEventSource } from '@microsoft/fetch-event-source';

import { API_BASE_URL } from '@app/core/http/api-base-url';
import { CartStore } from '@features/cart/cart.store';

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

const TERMINAL: ReadonlySet<SagaStatus> = new Set<SagaStatus>([
  'ORDER_CONFIRMED',
  'PAYMENT_FAILED',
  'ORDER_CANCELLED',
  'ORDER_FAILED_OUT_OF_STOCK_REFUNDED',
  'ORDER_FAILED_REFUND_FAILED',
]);

interface OrderEvent {
  status: SagaStatus;
  orderId?: string;
  paymentIntentId?: string;
  clientSecret?: string;
  expiresAt?: number; // epoch seconds
  reason?: string;
  message?: string;
}

interface StreamState {
  status: SagaStatus | null;
  orderId: string | null;
  paymentIntentId: string | null;
  clientSecret: string | null;
  expiresAt: number | null;
  detail: string | null;
  error: string | null;
  connectionLost: boolean;
  submitting: boolean;
  confirming: boolean;
}

const INITIAL_STATE: StreamState = {
  status: null,
  orderId: null,
  paymentIntentId: null,
  clientSecret: null,
  expiresAt: null,
  detail: null,
  error: null,
  connectionLost: false,
  submitting: false,
  confirming: false,
};

class StreamStopped extends Error {}

@Service()
export class OrderStreamService {
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly http = inject(HttpClient);
  private readonly cart = inject(CartStore);

  private readonly state = signal(INITIAL_STATE);
  private ctrl?: AbortController;
  private orderedIds: string[] = [];

  readonly status = this.select('status');
  readonly orderId = this.select('orderId');
  readonly paymentIntentId = this.select('paymentIntentId');
  readonly clientSecret = this.select('clientSecret');
  readonly expiresAt = this.select('expiresAt');
  readonly detail = this.select('detail');
  readonly error = this.select('error');
  readonly connectionLost = this.select('connectionLost');
  readonly submitting = this.select('submitting');
  readonly confirming = this.select('confirming');
  readonly terminal = computed(() => {
    const status = this.status();
    return status !== null && TERMINAL.has(status);
  });

  private toUserMessage(status: number, err: { code?: string; message?: string } | null): string {
    if (err?.code === 'ITEM_409') {
      const names = this.cart
        .items()
        .filter((item) => err.message?.includes(item.id))
        .map((item) => item.name);

      const list = names.length ? names.map((name) => `• ${name}`).join('\n') : '• Some items';
      return `Already owned or awaiting payment:\n${list}\nRemove them from your cart to continue.`;
    }

    return err?.message ?? `Request failed (${status})`;
  }

  async start(body: { cartId: string; userId: string; itemIds: string[] }): Promise<void> {
    if (this.submitting()) return; // double-click guard

    this.reset();
    this.orderedIds = [...body.itemIds];
    const ctrl = (this.ctrl = new AbortController());
    this.patch({ submitting: true });

    try {
      await fetchEventSource(`${this.baseUrl}/api/v1/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal,
        openWhenHidden: true, // don't reopen (and re-POST) on tab switch
        onopen: async (res) => {
          if (res.ok) return;
          const err = await res.json().catch(() => null);
          // 4xx = rejected, so the next try needs a new ID
          if (res.status >= 400 && res.status < 500) this.cart.newAttempt();
          throw new StreamStopped(this.toUserMessage(res.status, err));
        },
        onmessage: (ev) => {
          if (ctrl.signal.aborted || ev.event !== 'order-status') return;
          this.apply(JSON.parse(ev.data) as OrderEvent);
        },
        onclose: () => {
          throw new StreamStopped();
        },
        onerror: (e) => {
          throw e; // never auto-retry a POST
        },
      });
    } catch (e) {
      if (ctrl.signal.aborted || this.terminal()) return;

      if (this.status() === null) {
        const message = e instanceof StreamStopped && e.message;
        this.patch({ error: message || 'Could not create the order.' });
      } else {
        this.patch({ connectionLost: true });
      }
    } finally {
      // an older call must not unlock a newer one
      if (this.ctrl === ctrl) this.patch({ submitting: false });
    }
  }

  /** Mock payment. The next status arrives on the open stream. */
  confirm(paymentMethod = 'pm_card_PAYPAL'): void {
    const paymentIntentId = this.paymentIntentId();
    const clientSecret = this.clientSecret();
    if (!paymentIntentId || !clientSecret || this.confirming()) return;

    this.patch({ confirming: true, error: null });

    this.http
      .post(`/mock-stripe/payment_intents/${paymentIntentId}/confirm`, {
        clientSecret,
        paymentMethod,
      })
      .subscribe({
        error: () =>
          this.patch({ confirming: false, error: 'Payment could not be submitted. Try again.' }),
      });
  }

  cancel(): void {
    this.ctrl?.abort();
    this.patch({ submitting: false });
  }

  reset(): void {
    this.ctrl?.abort();
    this.state.set(INITIAL_STATE);
  }

  private apply(ev: OrderEvent): void {
    if (this.terminal()) return; // terminal is final

    this.patch({
      status: ev.status,
      detail: ev.reason ?? ev.message ?? null,
      ...(ev.orderId && { orderId: ev.orderId }),
      ...(ev.paymentIntentId && { paymentIntentId: ev.paymentIntentId }),
      ...(ev.clientSecret && { clientSecret: ev.clientSecret }),
      ...(ev.expiresAt && { expiresAt: ev.expiresAt }),
    });

    if (ev.orderId) this.cart.pendingOrderId.set(ev.orderId);

    if (this.terminal()) this.finish(ev.status);
  }

  private finish(status: SagaStatus): void {
    this.cart.pendingOrderId.set(null);

    // remove only what was paid for
    if (status === 'ORDER_CONFIRMED') this.orderedIds.forEach((id) => this.cart.remove(id));

    this.cart.newAttempt();
    this.cancel();
  }

  private patch(changes: Partial<StreamState>): void {
    this.state.update((state) => ({ ...state, ...changes }));
  }

  private select<K extends keyof StreamState>(key: K) {
    return computed(() => this.state()[key]);
  }
}
