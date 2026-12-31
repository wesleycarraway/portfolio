import { Routes } from '@angular/router';
import { NpsDashboardCase } from './cases/nps-dashboard/nps-dashboard';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Marcelo Wesley | UX/UI Designer e Design Engineer' },
  {
    path: 'cases/dashboard-nps',
    component: NpsDashboardCase,
    title: 'Dashboard de NPS em widgets | Marcelo Wesley',
  },
  { path: '**', redirectTo: '' },
];
