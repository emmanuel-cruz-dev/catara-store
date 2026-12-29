import { Routes } from '@angular/router';

import { Dashboard, Orders, Products, Settings } from './pages';

export const SELLER_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'Dashboard',
  },
  {
    path: 'products',
    component: Products,
    title: 'Mis productos',
  },
  {
    path: 'orders',
    component: Orders,
    title: 'Ventas recibidas',
  },
  {
    path: 'settings',
    component: Settings,
    title: 'Configuración de tienda',
  },
];
