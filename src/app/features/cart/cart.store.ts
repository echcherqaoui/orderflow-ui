import { computed, effect, inject, Service, signal } from '@angular/core';

import { CatalogItem } from '@app/shared/models/catalog-item';
import { StorageService } from '@app/core/storage/storage.service';

const STORAGE_KEY = 'cart';

interface SavedCart {
  cartId: string;
  items: CatalogItem[];
}

@Service()
export class CartStore {
  private readonly storage = inject(StorageService);
  private readonly saved = this.load();

  private readonly _items = signal<CatalogItem[]>(this.saved?.items ?? []);
  readonly pendingOrderId = signal<string | null>(null);

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);
  readonly totalCents = computed(() => this._items().reduce((s, i) => s + i.priceCents, 0));

  // one id per checkout attempt, not per browser session
  private readonly _cartId = signal<string>(this.saved?.cartId ?? crypto.randomUUID());

  get cartId() {
    return this._cartId();
  }

  constructor() {
    effect(() => {
      const cart: SavedCart = { cartId: this._cartId(), items: this._items() };
      this.storage.set(STORAGE_KEY, JSON.stringify(cart));
    });
  }

  add(item: CatalogItem) {
    if (this.pendingOrderId() || !item.available || this._items().some((i) => i.id === item.id)) return;
    this._items.update((list) => [...list, item]);
  }

  remove(id: string) {
    if (this.pendingOrderId()) return;
    this._items.update((list) => list.filter((i) => i.id !== id));
  }

  /** Call after ANY terminal outcome (confirmed, failed, cancelled, error). */
  newAttempt() {
    this._cartId.set(crypto.randomUUID());
  }

  clear() {
    this._items.set([]);
    this.newAttempt();
  }

  private load(): SavedCart | null {
    try {
      const cart = JSON.parse(this.storage.get(STORAGE_KEY) ?? 'null');
      return typeof cart?.cartId === 'string' && Array.isArray(cart.items) ? cart : null;
    } catch {
      return null;
    }
  }
}