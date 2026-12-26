import { Component, input, output } from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';

import { ItemCard } from '@features/catalog/item-card/item-card';
import { ClaimState } from '../claims.service';

@Component({
  selector: 'app-item-grid',
  imports: [ItemCard],
  template: `
    <ul class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      @for (item of items(); track item.id) {
        <li>
          <app-item-card [item]="item" [claim]="claims().get(item.id)" (add)="add.emit($event)" />
        </li>
      }
    </ul>
  `,
})
export class ItemGrid {
  readonly items = input.required<readonly CatalogItem[]>();
  readonly add = output<CatalogItem>();
  readonly claims = input(new Map<string, ClaimState>());
}
