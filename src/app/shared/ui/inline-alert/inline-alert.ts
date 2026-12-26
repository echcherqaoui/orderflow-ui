import { Component, input } from '@angular/core';

import { Icon } from '@app/shared/ui/icon/icon';

@Component({
  selector: 'app-inline-alert',
  imports: [Icon],
  template: `
    <div
      role="alert"
      class="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50/80 p-3 text-sm text-red-800"
    >
      <app-icon name="alert" class="mt-0.5 size-4 shrink-0" />
      <span class="whitespace-pre-line">{{ message() }}</span>
    </div>
  `,
})
export class InlineAlert {
  readonly message = input.required<string>();
}
