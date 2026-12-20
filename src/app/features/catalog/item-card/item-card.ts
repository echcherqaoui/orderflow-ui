import { Component, computed, input, output } from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';
import { Icon } from '@app/shared/ui/icon/icon';
import { MoneyPipe } from '@app/shared/pipes/money.pipe';

@Component({
  selector: 'app-item-card',
  imports: [Icon, MoneyPipe],
  templateUrl: './item-card.html'
})
export class ItemCard {
  readonly item = input.required<CatalogItem>();
  readonly add = output<CatalogItem>();

  protected readonly price = computed(() => this.item().priceCents / 100);
}
