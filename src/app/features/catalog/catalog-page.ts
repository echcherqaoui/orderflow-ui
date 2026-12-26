import { Component, inject, computed, effect, input } from '@angular/core';

import { Pagination } from '@app/shared/ui/pagination/pagination';
import { IconName } from '@app/shared/ui/icon/icon';
import { PageHeader } from '@app/shared/ui/page-header/page-header';
import { ErrorAlert } from '@app/shared/ui/error-alert/error-alert';
import { EmptyState } from '@app/shared/ui/empty-state/empty-state';

import { CartStore } from '@features/cart/cart.store';
import { CartLink } from '@features/cart/cart-link/cart-link';
import { CatalogService } from '@features/catalog/catalog.service';
import { ItemGrid } from '@features/catalog/item-grid/item-grid';
import { ItemSkeleton } from '@features/catalog/item-skeleton/item-skeleton';
import { ClaimsService } from '@features/catalog/claims.service';

@Component({
  selector: 'app-catalog-page',
  imports: [PageHeader, CartLink, ItemGrid, ItemSkeleton, ErrorAlert, EmptyState, Pagination],
  templateUrl: './catalog-page.html',
})
export class CatalogPage {
  protected readonly catalog = inject(CatalogService);
  protected readonly cart = inject(CartStore);
  protected readonly skeletons = computed(() => Array.from({ length: this.catalog.size() }));
  protected readonly claims = inject(ClaimsService);

  readonly icon = input<IconName>('cube');

  constructor() {
    effect(() => {
      this.catalog.page();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    this.claims.reload();
  }
}
