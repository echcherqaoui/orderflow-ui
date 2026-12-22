import { Component, computed, effect, inject } from '@angular/core';

import { EmailStore } from '@app/core/auth/email.store';
import { DetailRow } from '@app/shared/ui/detail-row/detail-row';
import { LinkButton } from '@app/shared/ui/link-button/link-button';
import { PageHeader } from '@app/shared/ui/page-header/page-header';
import { StatusDot } from '@app/shared/ui/status-dot/status-dot';

import { CartStore } from '@features/cart/cart.store';
import { ExpiryCountdown } from '@features/checkout/expiry-countdown/expiry-countdown';
import { OrderStatusCard } from '@features/checkout/order-status-card/order-status-card';
import { ORDER_STATUS_LABELS } from '@features/checkout/order-status-labels';
import { OrderStreamService } from '@features/checkout/order-stream.service';
import { OrderSummary } from '@features/checkout/order-summary/order-summary';
import { PlaceOrder } from '@features/checkout/place-order/place-order';
import { PaymentForm } from './payment-form/payment-form';

@Component({
  selector: 'app-checkout-page',
  imports: [
    PageHeader,
    LinkButton,
    OrderSummary,
    PlaceOrder,
    OrderStatusCard,
    DetailRow,
    StatusDot,
    ExpiryCountdown,
    PaymentForm,
  ],
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  protected readonly cart = inject(CartStore);
  protected readonly stream = inject(OrderStreamService);
  protected readonly email = inject(EmailStore).email;

  protected readonly canSubmit = computed(() => this.cart.count() > 0 && !this.stream.submitting());

  protected readonly statusLabel = computed(() => {
    const status = this.stream.status();
    return status ? (ORDER_STATUS_LABELS[status] ?? status) : '';
  });

  protected readonly awaitingPayment = computed(() => {
    const status = this.stream.status();
    return (
      !!this.stream.clientSecret() &&
      (status === 'PAYMENT_READY' || status === 'PAYMENT_SESSION_ACTIVE')
    );
  });

  constructor() {
    // same condition as before: reset only on a non-terminal error
    if (!this.stream.terminal() && this.stream.error()) this.stream.reset();

    effect(() => {
      if (this.stream.status() === 'ORDER_CONFIRMED') this.cart.clear();
      else if (this.stream.terminal() || this.stream.error()) this.cart.newAttempt();
    });
  }

  protected submit() {
    const userId = this.email();
    if (!userId) return;

    this.stream.start({
      cartId: this.cart.cartId,
      userId,
      itemIds: this.cart.items().map((i) => i.id),
    });
  }
}
