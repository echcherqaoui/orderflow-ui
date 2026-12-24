import { httpResource } from '@angular/common/http';
import { OnInit, Service, computed, signal } from '@angular/core';

import { PagedModel } from '@app/shared/models/paged-model';
import { CatalogItem } from '@app/shared/models/catalog-item';

const EMPTY_PAGE: PagedModel<CatalogItem> = {
  content: [],
  page: {
    totalElements: 0,
    totalPages: 0,
    number: 0,
    size: 0,
  },
};

@Service()
export class CatalogService {
  private readonly _page = signal(0);
  private readonly _size = signal(20);

  private readonly resource = httpResource<PagedModel<CatalogItem>>(
    () => ({
      url: '/api/v1/items',
      params: { page: this._page(), size: this._size() },
    }),
    { defaultValue: EMPTY_PAGE },
  );

  readonly size = this._size.asReadonly();
  readonly page = this._page.asReadonly();

  readonly items = computed(() => this.resource.value().content);
  readonly totalPages = computed(() => this.resource.value().page.totalPages);

  readonly isLoading = this.resource.isLoading;
  readonly error = this.resource.error;

  goTo(page: number): void {
    this._page.set(page);
  }

  reload(): void {
    this.resource.reload();
  }
}
