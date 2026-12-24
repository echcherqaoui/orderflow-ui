import { Component, computed, inject, input } from '@angular/core';
import { OrderDetailService } from '../order-detail.service';
import { MoneyPipe } from '@src/app/shared/pipes/money.pipe';

@Component({
  selector: 'app-order-item-list',
  imports: [MoneyPipe],
  templateUrl: './order-item-list.html',
})
export class OrderItemList {

  protected readonly orderDetail = inject(OrderDetailService);

  readonly itemIds = input.required<readonly string[]>();


  protected readonly itemsById = computed(
    () => new Map(this.orderDetail.items().map((i) => [i.id, i])),
  );
}