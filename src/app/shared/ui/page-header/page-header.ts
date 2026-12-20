import { Component, input } from '@angular/core';

import { Icon, IconName } from '@app/shared/ui/icon/icon';

@Component({
  selector: 'app-page-header',
  imports: [Icon],
  templateUrl: './page-header.html'
})
export class PageHeader {
  readonly eyebrow = input.required<string>();
  readonly section = input.required<string>();
  readonly title = input.required<string>();
  readonly icon = input.required<IconName>();
}