import { Service, computed, inject, signal } from '@angular/core';

import { StorageService } from '@app/core/storage/storage.service';

const EMAIL_KEY = 'orderflow.email';

@Service()
export class EmailStore {
  private readonly storage = inject(StorageService);
  private readonly _email = signal<string | null>(this.storage.get(EMAIL_KEY));

  readonly email = this._email.asReadonly();
  readonly isLoggedIn = computed(() => this._email() !== null);

  login(raw: string): void {
    const email = raw.trim().toLowerCase();
    if (!email) return;

    this._email.set(email);
    this.storage.set(EMAIL_KEY, email);
  }

  logout(): void {
    this._email.set(null);
    this.storage.remove(EMAIL_KEY);
  }
}