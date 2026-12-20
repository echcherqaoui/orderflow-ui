import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmailStore } from '@app/core/auth/email.store';
import { EmailForm } from './email-form/email-form';

@Component({
  selector: 'app-login-page',
  imports: [EmailForm],
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly store = inject(EmailStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected login(email: string): void {
    this.store.login(email);
    this.router.navigateByUrl(this.returnUrl());
  }

  private returnUrl(): string {
    const url = this.route.snapshot.queryParamMap.get('returnUrl');
    return url?.startsWith('/') && !url.startsWith('//') ? url : '/';
  }
}
