import { Component, inject } from '@angular/core';

import { EmptyState } from '@app/shared/ui/empty-state/empty-state';
import { ErrorAlert } from '@app/shared/ui/error-alert/error-alert';
import { LinkButton } from '@app/shared/ui/link-button/link-button';
import { PageHeader } from '@app/shared/ui/page-header/page-header';
import { Pagination } from '@app/shared/ui/pagination/pagination';

import { OrderList } from '@features/orders/list/order-list/order-list';
import { OrderSkeleton } from '@features/orders/list/order-skeleton/order-skeleton';
import { OrdersService } from '@features/orders/list/orders.service';

@Component({
  selector: 'app-orders-page',
  imports: [PageHeader, LinkButton, EmptyState, ErrorAlert, Pagination, OrderList, OrderSkeleton],
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  protected readonly orders = inject(OrdersService);
  protected readonly skeletons = Array.from({ length: 3 }, (_, i) => i);
}
