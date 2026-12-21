import { Routes } from '@angular/router';

import { Login, Register, ForgotPassword, ResetPassword } from './pages';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    component: Login,
    title: 'Iniciar sesión',
  },
  {
    path: 'register',
    component: Register,
    title: 'Registrarse',
  },
  {
    path: 'forgot-password',
    component: ForgotPassword,
    title: 'Recuperar contraseña',
  },
  {
    path: 'reset-password/:token',
    component: ResetPassword,
    title: 'Restablecer contraseña',
  },
];
