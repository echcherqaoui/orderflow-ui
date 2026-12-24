import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderDetail } from '@features/orders/models/order-detail';
import { OrderItem } from '../models/order-item';

@Service()
export class OrderDetailService {
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  private readonly resource = httpResource<OrderDetail>(() =>
    this.id ? { url: `/api/v1/orders/${this.id}` } : undefined,
  );

  readonly order = computed(() => (this.resource.hasValue() ? this.resource.value() : null));
  readonly isLoading = this.resource.isLoading;
  readonly error = this.resource.error;

  private readonly itemIds = computed(() => this.order()?.itemIds ?? [], {
    equal: (a, b) => a.join() === b.join(),
  });

  private readonly itemsResource = httpResource<OrderItem[]>(() =>
    this.itemIds().length
      ? { url: '/api/v1/items', params: { ids: [...this.itemIds()] } }
      : undefined,
  );

  readonly items = computed(() =>this.itemsResource.hasValue() ? this.itemsResource.value() : [],);
  readonly itemsLoading = this.itemsResource.isLoading;
  readonly itemsError = this.itemsResource.error;

  reload(): void {
    this.resource.reload();
  }

  reloadItems(): void {
    this.itemsResource.reload();
  }
}
