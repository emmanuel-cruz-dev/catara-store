import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, TitleStrategy, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';
import { AppTitleStrategy } from './core/strategies';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      })
    ),

    {
      provide: TitleStrategy,
      useClass: AppTitleStrategy,
    },

    provideHttpClient(withFetch()),

    providePrimeNG({
      theme: {
        preset: Aura,
      },
      license: 'YOUR-PRIMEUI-LICENSE-KEY',
    }),
  ],
};
