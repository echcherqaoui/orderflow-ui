import { afterNextRender, Component, DestroyRef, ElementRef, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '@app/shared/ui/icon/icon';

import { FlyToCartService } from '@features/cart/fly-to-cart.service';

@Component({
  selector: 'app-cart-link',
  imports: [RouterLink, Icon],
  host: { class: 'max-sm:self-start' },
  templateUrl: './cart-link.html',
})
export class CartLink {
  readonly count = input(0);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const unregister = inject(FlyToCartService).register(element);
    inject(DestroyRef).onDestroy(unregister);
  }
}
