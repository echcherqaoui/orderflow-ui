import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { API_BASE_URL } from '@app/core/http/api-base-url';


export const apiUrlInterceptor: HttpInterceptorFn = (req, next) => {
  const base = inject(API_BASE_URL);
  return base && req.url.startsWith('/api/')
    ? next(req.clone({ url: base + req.url }))
    : next(req);
};