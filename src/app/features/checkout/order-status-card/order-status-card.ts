import { Component, input } from '@angular/core';

import { InlineAlert } from '@app/shared/ui/inline-alert/inline-alert';

@Component({
  selector: 'app-order-status-card',
  imports: [InlineAlert],
  templateUrl: './order-status-card.html',
})
export class OrderStatusCard {
  readonly label = input.required<string>();
  readonly error = input<string | null>(null);
  readonly detail = input<string | null>(null);
}