import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-link-button',
  imports: [RouterLink],
  host: { '[class.w-full]': 'fullWidth()' },
  template: `<a [routerLink]="to()" [class]="classes()"><ng-content /></a>`,
})
export class LinkButton {
  readonly to = input.required<string>();
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly fullWidth = input(false);

  protected readonly classes = computed(() => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-xl text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2';
    const variant =
      this.variant() === 'primary'
        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-violet-700 active:scale-[0.99]'
        : 'border border-slate-200 bg-white px-4 py-2.5 font-medium text-slate-700 shadow-xs hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700';
    return `${base} ${variant} ${this.fullWidth() ? 'w-full' : ''}`;
  });
}
