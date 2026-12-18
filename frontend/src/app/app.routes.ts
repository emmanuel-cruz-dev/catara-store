import { Routes } from '@angular/router';

import { MainLayout } from './layouts';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home').then((m) => m.HOME_ROUTES),
      },
    ],
  },
];
