import { Routes } from '@angular/router';

import { EmptyLayout, MainLayout } from './layouts';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home').then((m) => m.HOME_ROUTES),
      },
      {
        path: 'products',
        loadChildren: () => import('./features/product').then((m) => m.PRODUCT_ROUTES),
      },
    ],
  },
  {
    path: 'error',
    component: EmptyLayout,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/error').then((m) => m.ERRORS_ROUTES),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'error/not-found',
  },
];
