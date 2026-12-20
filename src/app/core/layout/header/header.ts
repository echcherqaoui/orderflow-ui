import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { EmailStore } from '@app/core/auth/email.store';
import { CartStore } from '@app/features/cart/cart.store';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
})
export class Header {
  protected store = inject(EmailStore);
  protected cart = inject(CartStore);
  private router = inject(Router);

  logout() {
    this.store.logout();
    this.cart.clear();
    this.router.navigate(['/login']);
  }
}
