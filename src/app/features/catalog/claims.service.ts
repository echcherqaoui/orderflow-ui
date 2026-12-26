import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';

import { API_BASE_URL } from '@app/core/http/api-base-url';

export type ClaimState = 'PENDING' | 'OWNED';

interface ClaimedItem {
  itemId: string;
  state: ClaimState;
}

@Service()
export class ClaimsService {
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly claims = httpResource<ClaimedItem[]>(
    () => `${this.baseUrl}/api/v1/orders/claims`,
  );

  readonly byItemId = computed(() => {
    const claims = this.claims.hasValue() ? this.claims.value() : [];
    return new Map(claims.map((c) => [c.itemId, c.state]));
  });

  reload(): void {
    this.claims.reload();
  }
}
