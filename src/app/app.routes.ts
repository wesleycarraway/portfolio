import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Marcelo Wesley | UX/UI Designer e Design Engineer' },
  { path: '**', redirectTo: '' },
];
