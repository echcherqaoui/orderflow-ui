import { Component, computed, input } from '@angular/core';
import { statusLabel } from '@features/orders/order-labels';

@Component({
  selector: 'app-order-status-badge',
  template: `
    <span
      class="rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset"
      [class]="classes()"
    >
      {{ label() }}
    </span>
  `,
})
export class OrderStatusBadge {
  readonly status = input.required<string>();

  protected readonly label = computed(() => statusLabel(this.status()));
  protected readonly classes = computed(() => {
    switch (this.status()) {
      case 'COMPLETED':
        return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
      case 'CANCELLED':
        return 'bg-red-50 text-red-700 ring-red-600/20';
      default:
        return 'bg-amber-50 text-amber-700 ring-amber-600/20';
    }
  });
}
