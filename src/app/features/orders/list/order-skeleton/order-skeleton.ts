import { Component } from '@angular/core';

@Component({
  selector: 'app-order-skeleton',
  template: `
    <div class="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-xs">
      <div class="flex items-start justify-between gap-4">
        <div class="space-y-2">
          <div class="h-4 w-24 animate-pulse rounded bg-slate-200"></div>
          <div class="h-3 w-32 animate-pulse rounded bg-slate-100"></div>
        </div>
        <div class="h-6 w-24 animate-pulse rounded-full bg-slate-100"></div>
      </div>
      <div class="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3.5">
        <div class="h-4 w-16 animate-pulse rounded bg-slate-100"></div>
        <div class="h-5 w-20 animate-pulse rounded bg-slate-200"></div>
      </div>
    </div>
  `,
})
export class OrderSkeleton {}
