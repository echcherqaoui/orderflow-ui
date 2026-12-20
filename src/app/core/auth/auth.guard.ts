import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { EmailStore } from '@app/core/auth/email.store';

// core/auth.guard.ts
export const authGuard: CanActivateFn = (_, state) => {
  const store = inject(EmailStore);
  const router = inject(Router);
  
  return store.isLoggedIn()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
