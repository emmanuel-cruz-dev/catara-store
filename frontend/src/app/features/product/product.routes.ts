import { Routes } from '@angular/router';

import { ProductList, ProductDetail } from './pages';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    component: ProductList,
    title: 'Productos disponibles',
  },
  {
    path: ':id',
    component: ProductDetail,
    title: 'Detalle de producto',
  },
];
