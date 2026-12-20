import { Component, input, output } from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';
import { MoneyPipe } from '@app/shared/pipes/money.pipe';
import { Icon } from '@app/shared/ui/icon/icon';

@Component({
  selector: 'app-cart-line',
  imports: [Icon, MoneyPipe],
  templateUrl: './cart-line.html',
})
export class CartLine {
  readonly item = input.required<CatalogItem>();
  readonly remove = output<string>();
}
