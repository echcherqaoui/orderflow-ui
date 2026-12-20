import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-dot',
  host: {
    class: 'inline-block size-1.5 rounded-full',
    '[class.bg-emerald-500]': "tone() === 'ok'",
    '[class.bg-amber-500]': "tone() === 'warn'",
    'aria-hidden': 'true',
  },
  template: '',
})
export class StatusDot {
  readonly tone = input<'ok' | 'warn'>('ok');
}
