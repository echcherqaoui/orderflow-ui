import { Component, input, output } from '@angular/core';

import { Icon } from '@app/shared/ui/icon/icon';
import { InlineAlert } from '@app/shared/ui/inline-alert/inline-alert';
import { Spinner } from '@app/shared/ui/spinner/spinner';

@Component({
  selector: 'app-place-order',
  imports: [Icon, InlineAlert, Spinner],
  templateUrl: './place-order.html',
})
export class PlaceOrder {
  readonly email = input.required<string | null>();
  readonly submitting = input(false);
  readonly disabled = input(false);
  readonly error = input<string | null>(null);
  readonly placeOrder = output<void>();
}
