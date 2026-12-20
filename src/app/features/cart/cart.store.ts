import { computed, Service, signal } from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';

@Service()
export class CartStore {
  private readonly _items = signal<CatalogItem[]>([]);
  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);
  readonly totalCents = computed(() => this._items().reduce((s, i) => s + i.priceCents, 0));

  // one id per checkout attempt, not per browser session
  private _cartId = crypto.randomUUID();
  
  get cartId() {
    return this._cartId;
  }

  add(item: CatalogItem) {   
    if (!item.available || this._items().some((i) => i.id === item.id)) return;
    this._items.update((list) => [...list, item]);
  }

  remove(id: string) {
    this._items.update((list) => list.filter((i) => i.id !== id));
  }

  /** Call after ANY terminal outcome (confirmed, failed, cancelled, error). */
  newAttempt() {
    this._cartId = crypto.randomUUID();
  }

  clear() {
    this._items.set([]);
    this.newAttempt();
  }
}
