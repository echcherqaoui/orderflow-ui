import { httpResource } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';

import { EmailStore } from '@app/core/auth/email.store';
import { PagedModel } from '@app/shared/models/paged-model';

import { MyOrder } from '@features/orders/models/my-order';

@Service()
export class OrdersService {
  private readonly email = inject(EmailStore).email;
  private readonly _page = signal(0);

  private readonly resource = httpResource<PagedModel<MyOrder>>(() =>
    this.email() ? { url: '/api/v1/orders', params: { page: this._page() } } : undefined,
  );

  readonly page = this._page.asReadonly();
  readonly orders = computed(() => (this.resource.hasValue() ? this.resource.value().content : []));
  readonly totalPages = computed(() =>
    this.resource.hasValue() ? this.resource.value().page.totalPages : 0,
  );
  readonly isLoading = this.resource.isLoading;
  readonly error = this.resource.error;

  goTo(page: number): void {
    this._page.set(page);
  }

  reload(): void {
    this.resource.reload();
  }
}
