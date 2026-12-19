import { Routes } from '@angular/router';

// Tools, Docs, Log in and Sign up are added in their own PRs; until then they fall back to the landing page.
export const routes: Routes = [
  { path: '', title: 'Colony: every tool, one home', loadComponent: () => import('./pages/landing/landing').then(m => m.Landing) },
  { path: '**', redirectTo: '' },
];
