import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home').then(m => m.Home) },
  { path: 'portfolio', loadComponent: () => import('./features/portfolio/portfolio').then(m => m.Portfolio) },
  { path: 'informativa', loadComponent: () => import('./features/informativa/informativa').then(m => m.Informativa) },
  { path: 'ecommerce', loadComponent: () => import('./features/ecommerce/ecommerce').then(m => m.Ecommerce) },
  { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'blog', loadComponent: () => import('./features/blog/blog').then(m => m.Blog) },
  { path: 'landing', loadComponent: () => import('./features/landing/landing').then(m => m.Landing) },
  { path: 'reservas', loadComponent: () => import('./features/reservas/reservas').then(m => m.Reservas) },
  { path: 'saas', loadComponent: () => import('./features/saas/saas').then(m => m.Saas) },
  { path: '**', loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFound) }
];
