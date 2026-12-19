import { Routes } from '@angular/router';

// Tools and Docs are added in their own PR; until then they fall back to the landing page.
export const routes: Routes = [
  { path: '', title: 'Colony: every tool, one home', loadComponent: () => import('./pages/landing/landing').then(m => m.Landing) },
  { path: 'login', title: 'Log in · Colony', data: { mode: 'login' }, loadComponent: () => import('./pages/auth/auth').then(m => m.Auth) },
  { path: 'signup', title: 'Sign up · Colony', data: { mode: 'signup' }, loadComponent: () => import('./pages/auth/auth').then(m => m.Auth) },
  { path: '**', redirectTo: '' },
];
