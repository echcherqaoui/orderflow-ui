
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { EmailStore } from './email.store';

export const userIdInterceptor: HttpInterceptorFn = (req, next) => {
  const email = inject(EmailStore).email();
  return email && req.method === 'GET' && req.url.startsWith('/api/')
    ? next(req.clone({ setHeaders: { 'X-User-Id': email } }))
    : next(req);
};