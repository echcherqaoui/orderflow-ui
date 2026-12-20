import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly page = input.required<number>();        // 0-based
  readonly totalPages = input.required<number>();
  readonly pageChange = output<number>();

  protected readonly isFirst = computed(() => this.page() === 0);
  protected readonly isLast = computed(() => this.page() >= this.totalPages() - 1);

  // window of up to 5 pages around the current one
  protected readonly pages = computed(() => {
    const total = this.totalPages();
    const start = Math.max(0, Math.min(this.page() - 2, total - 5));
    const end = Math.min(total, start + 5);
    return Array.from({ length: end - start }, (_, i) => start + i);
  });

  protected go(p: number) {
    (p >= 0 && p < this.totalPages() && p !== this.page()) && this.pageChange.emit(p);
  }
}