import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from '@app/app.routes';
import { apiUrlInterceptor } from '@app/core/http/api-url.interceptor';
import { userIdInterceptor } from './core/auth/user-id.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([apiUrlInterceptor, userIdInterceptor])),
    provideRouter(routes),
  ],
};
