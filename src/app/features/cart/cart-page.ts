import { Component, inject } from '@angular/core';

import { EmptyState } from '@app/shared/ui/empty-state/empty-state';
import { LinkButton } from '@app/shared/ui/link-button/link-button';
import { PageHeader } from '@app/shared/ui/page-header/page-header';

import { CartLine } from '@features/cart/cart-line/cart-line';
import { CartSummary } from '@features/cart/cart-summary/cart-summary';
import { CartStore } from '@features/cart/cart.store';

@Component({
  selector: 'app-cart-page',
  imports: [PageHeader, LinkButton, EmptyState, CartLine, CartSummary],
  templateUrl: './cart-page.html',
})
export class CartPage {
  protected readonly cart = inject(CartStore);
}
