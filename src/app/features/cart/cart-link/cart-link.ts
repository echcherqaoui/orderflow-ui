import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '@app/shared/ui/icon/icon';

@Component({
  selector: 'app-cart-link',
  imports: [RouterLink, Icon],
  host: { class: 'max-sm:self-start' },
  templateUrl: './cart-link.html'
})
export class CartLink {
  readonly count = input(0);
}
