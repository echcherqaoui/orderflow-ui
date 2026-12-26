import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';
import { Icon } from '@app/shared/ui/icon/icon';
import { MoneyPipe } from '@app/shared/pipes/money.pipe';

import { FlyToCartService } from '@features/cart/fly-to-cart.service';
import { ClaimState } from '@features/catalog/claims.service';

/** Catalog card with add-to-cart feedback. */
@Component({
  selector: 'app-item-card',
  imports: [Icon, MoneyPipe],
  templateUrl: './item-card.html',
})
export class ItemCard {
  readonly item = input.required<CatalogItem>();
  readonly add = output<CatalogItem>();
  readonly claim = input<ClaimState>();

  private readonly flyToCart = inject(FlyToCartService);
  // Image area (#media), the element that flies to the cart
  private readonly media = viewChild.required<ElementRef<HTMLElement>>('media');

  protected onAdd(): void {
    this.add.emit(this.item());
    this.flyToCart.fly(this.media().nativeElement);
  }
}
