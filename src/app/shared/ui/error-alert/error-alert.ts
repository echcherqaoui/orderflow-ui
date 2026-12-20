import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-alert',
  templateUrl: './error-alert.html'
})
export class ErrorAlert {
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly retry = output<void>();
}
