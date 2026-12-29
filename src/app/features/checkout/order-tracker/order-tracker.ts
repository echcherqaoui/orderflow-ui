import { Component, computed, ElementRef, inject, linkedSignal } from '@angular/core';
import { isActive, Router, RouterLink } from '@angular/router';

import { DetailRow } from '@app/shared/ui/detail-row/detail-row';
import { StatusDot } from '@app/shared/ui/status-dot/status-dot';
import { ExpiryCountdown } from '@features/checkout/expiry-countdown/expiry-countdown';
import { OrderStatusCard } from '@features/checkout/order-status-card/order-status-card';
import { ORDER_STATUS_LABELS } from '@features/checkout/order-status-labels';
import { OrderStreamService } from '@features/checkout/order-stream.service';

@Component({
  selector: 'app-order-tracker',
  imports: [RouterLink, OrderStatusCard, DetailRow, StatusDot, ExpiryCountdown],
  templateUrl: './order-tracker.html',
  host: {
    '(document:pointerdown)': 'onPointerDown($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
})
export class OrderTracker {
  protected readonly stream = inject(OrderStreamService);
  protected readonly onCheckout = isActive('/checkout', inject(Router));
  
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  // reopens automatically for each new order
  protected readonly open = linkedSignal({
    source: this.stream.orderId,
    computation: () => true,
  });

  protected readonly label = computed(() => {
    const status = this.stream.status();
    return status ? (ORDER_STATUS_LABELS[status] ?? status) : '';
  });

  protected onPointerDown(event: Event) {
    if (!event.composedPath().includes(this.host)) this.open.set(false);
  }

  protected readonly closed = linkedSignal({
    source: this.stream.orderId,
    computation: () => false,
  });
}