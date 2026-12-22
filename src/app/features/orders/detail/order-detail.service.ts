import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderDetail } from '@features/orders/models/order-detail';

@Service()
export class OrderDetailService {
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');

  private readonly resource = httpResource<OrderDetail>(() =>
    this.id ? { url: `/api/v1/orders/${this.id}` } : undefined,
  );

  readonly order = computed(() => (this.resource.hasValue() ? this.resource.value() : null));
  readonly isLoading = this.resource.isLoading;
  readonly error = this.resource.error;

  reload(): void {
    this.resource.reload();
  }
}
