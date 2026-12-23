import { Component, input } from '@angular/core';

import { Spinner } from '@app/shared/ui/spinner/spinner';

import { OrderCard } from '@features/orders/list/order-card/order-card';
import { MyOrder } from '@features/orders/models/my-order';

@Component({
  selector: 'app-order-list',
  imports: [OrderCard, Spinner],
  templateUrl: './order-list.html',
})
export class OrderList {
  readonly orders = input.required<readonly MyOrder[]>();
  readonly refreshing = input(false);
}
