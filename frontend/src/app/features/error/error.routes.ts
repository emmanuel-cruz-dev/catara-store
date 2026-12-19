import { Routes } from '@angular/router';

import { Forbidden, NotFound, ServerError } from './pages';

export const ERRORS_ROUTES: Routes = [
  {
    path: 'forbidden',
    component: Forbidden,
    title: 'Acceso denegado',
  },
  {
    path: 'not-found',
    component: NotFound,
    title: 'Página no encontrada',
  },
  {
    path: 'server-error',
    component: ServerError,
    title: 'Error del servidor',
  },
  {
    path: '**',
    redirectTo: 'not-found',
  },
];
