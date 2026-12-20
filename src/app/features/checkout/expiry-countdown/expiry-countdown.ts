import { Component, computed, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval, startWith } from 'rxjs';

@Component({
  selector: 'app-expiry-countdown',
  template: `<span class="tabular-nums">{{ text() }}</span>`,
})
export class ExpiryCountdown {
  /** epoch seconds */
  readonly expiresAt = input.required<number>();

  private readonly tick = toSignal(interval(1000).pipe(startWith(0)), { requireSync: true });

  protected readonly text = computed(() => {
    this.tick();
    const s = Math.max(0, this.expiresAt() - Math.floor(Date.now() / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  });
}
