import { Component } from '@angular/core';

@Component({
  selector: 'app-item-skeleton',
  template: `
    <div class="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm">
      <div class="aspect-[4/3] w-full animate-pulse bg-slate-100"></div>
      <div class="space-y-3 p-5">
        <div class="h-4 w-3/4 animate-pulse rounded bg-slate-100"></div>
        <div class="h-4 w-1/2 animate-pulse rounded bg-slate-100"></div>
        <div class="mt-4 h-6 w-1/3 animate-pulse rounded bg-slate-100"></div>
      </div>
    </div>

  `
})
export class ItemSkeleton {}