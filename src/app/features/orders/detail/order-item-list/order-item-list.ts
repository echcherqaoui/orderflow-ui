import { Component, input } from '@angular/core';

@Component({
  selector: 'app-order-item-list',
  templateUrl: './order-item-list.html',
})
export class OrderItemList {
  readonly itemIds = input.required<readonly string[]>();
}