import { Component, inject } from '@angular/core';

import { ErrorAlert } from '@app/shared/ui/error-alert/error-alert';
import { LinkButton } from '@app/shared/ui/link-button/link-button';
import { PageHeader } from '@app/shared/ui/page-header/page-header';

import { OrderDetailCard } from '@src/app/features/orders/detail/order-detail-card/order-detail-card';
import { OrderDetailSkeleton } from '@src/app/features/orders/detail/order-detail-skeleton/order-detail-skeleton';
import { OrderDetailService } from '@src/app/features/orders/detail/order-detail.service';

@Component({
  selector: 'app-order-detail-page',
  imports: [PageHeader, LinkButton, ErrorAlert, OrderDetailCard, OrderDetailSkeleton],
  providers: [OrderDetailService],
  templateUrl: './order-detail-page.html',
})
export class OrderDetailPage {
  protected readonly detail = inject(OrderDetailService);
}