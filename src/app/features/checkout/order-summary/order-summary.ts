import { Component, computed, input } from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';
import { MoneyPipe } from '@app/shared/pipes/money.pipe';

@Component({
  selector: 'app-order-summary',
  imports: [MoneyPipe],
  templateUrl: './order-summary.html',
})
export class OrderSummary {
  readonly items = input.required<readonly CatalogItem[]>();
  readonly totalCents = input.required<number>();

  protected readonly count = computed(() => this.items().length);
}
