import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MoneyPipe } from '@app/shared/pipes/money.pipe';

import { reasonLabel } from '@features/orders/order-labels';
import { OrderStatusBadge } from '@features/orders/order-status-badge/order-status-badge';
import { MyOrder } from '@features/orders/models/my-order';

@Component({
  selector: 'app-order-card',
  imports: [DatePipe, MoneyPipe, RouterLink, OrderStatusBadge],
  templateUrl: './order-card.html',
})
export class OrderCard {
  readonly order = input.required<MyOrder>();

  protected readonly shortId = computed(() => this.order().id.slice(0, 8));
  protected readonly reason = computed(() => reasonLabel(this.order().cancellationReason));
}