import { Component, computed, input } from '@angular/core';

import { MoneyPipe } from '@app/shared/pipes/money.pipe';
import { LinkButton } from '@app/shared/ui/link-button/link-button';

@Component({
  selector: 'app-cart-summary',
  imports: [LinkButton, MoneyPipe],
  templateUrl: './cart-summary.html',
})
export class CartSummary {
  readonly count = input.required<number>();
  readonly totalCents = input.required<number>();

  protected readonly label = computed(() => (this.count() === 1 ? 'item' : 'items'));
}
