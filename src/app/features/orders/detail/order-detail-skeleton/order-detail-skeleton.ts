import { Component } from '@angular/core';

@Component({
  selector: 'app-order-detail-skeleton',
  templateUrl: './order-detail-skeleton.html',
})
export class OrderDetailSkeleton {
  protected readonly rows = Array.from({ length: 5 });
  protected readonly items = Array.from({ length: 3 });
}