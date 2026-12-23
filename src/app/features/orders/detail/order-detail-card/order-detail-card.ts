import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { MoneyPipe } from '@app/shared/pipes/money.pipe';
import { DetailRow } from '@app/shared/ui/detail-row/detail-row';
import { InlineAlert } from '@app/shared/ui/inline-alert/inline-alert';

import { OrderStatusBadge } from '@features/orders/order-status-badge/order-status-badge';
import { OrderItemList } from '@features/orders/detail/order-item-list/order-item-list';
import { OrderDetail } from '@features/orders/models/order-detail';
import { humanize, reasonLabel } from '@features/orders/order-labels';
@Component({
  selector: 'app-order-detail-card',
  imports: [DatePipe, MoneyPipe, DetailRow, InlineAlert, OrderStatusBadge, OrderItemList],
  templateUrl: './order-detail-card.html',
})
export class OrderDetailCard {
  readonly order = input.required<OrderDetail>();
  readonly refreshing = input(false);

  protected readonly reason = computed(() => reasonLabel(this.order().cancellationReason));
  protected readonly humanize = humanize;
}