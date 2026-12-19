import { Routes } from '@angular/router';

// Log in and Sign up are added in their own PR; until then they fall back to the landing page.
export const routes: Routes = [
  { path: '', title: 'Colony: every tool, one home', loadComponent: () => import('./pages/landing/landing').then(m => m.Landing) },
  {
    path: 'tools', title: 'Tools · Colony',
    data: { eyebrow: 'The tools', showTools: true, copy: 'Each tool gets its own page with what it replaces, its versions and how to install it, as it ships. Cache comes first, then Kit.' },
    loadComponent: () => import('./pages/coming-soon/coming-soon').then(m => m.ComingSoon),
  },
  {
    path: 'docs', title: 'Docs · Colony',
    data: { eyebrow: 'Documentation', copy: 'The guides are being written alongside the code. Install, the CLI for each tool and how the tools fit together will be documented with the first release.' },
    loadComponent: () => import('./pages/coming-soon/coming-soon').then(m => m.ComingSoon),
  },
  { path: '**', redirectTo: '' },
];
