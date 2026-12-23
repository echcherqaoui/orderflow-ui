import { Component, ElementRef, HostListener, inject, viewChild } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { EmailStore } from '@app/core/auth/email.store';
import { CartStore } from '@app/features/cart/cart.store';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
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

  private readonly menu = viewChild<ElementRef<HTMLDetailsElement>>('menu');

  @HostListener('document:pointerdown', ['$event'])
  onPointerDown(event: PointerEvent) {
    const el = this.menu()?.nativeElement;
    if (el?.open && !el.contains(event.target as Node)) el.open = false;
  }
}
