import { Routes } from '@angular/router';
import { Home } from './pages/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'brand', loadComponent: () => import('./pages/brand').then((m) => m.Brand) },
  { path: '**', redirectTo: '' },
];
