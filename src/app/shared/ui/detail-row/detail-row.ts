import { Component, input } from '@angular/core';

@Component({
  selector: 'app-detail-row',
  host: { role: 'listitem', class: 'flex items-center justify-between gap-4 py-3' },
  template: `
    <span class="text-slate-500">{{ label() }}</span>
    <span class="inline-flex items-center gap-1.5 text-slate-900"> <ng-content /></span>
  `,
})
export class DetailRow {
  readonly label = input.required<string>();
}
