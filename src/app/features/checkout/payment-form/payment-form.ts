import { Component, input, output } from '@angular/core';
import { MoneyPipe } from '@app/shared/pipes/money.pipe';
import { Spinner } from '@app/shared/ui/spinner/spinner';

@Component({
  selector: 'app-payment-form',
  imports: [MoneyPipe, Spinner],
  templateUrl: './payment-form.html',
})
export class PaymentForm {
  readonly totalCents = input.required<number>();
  readonly confirming = input(false);
  readonly pay = output<void>();
}
