import { Routes } from '@angular/router';
import { LandingIndicacaoCase } from './cases/landing-indicacao/landing-indicacao';
import { PlanoDeTrackingCase } from './cases/plano-de-tracking/plano-de-tracking';
import { NpsDashboardCase } from './cases/nps-dashboard/nps-dashboard';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Marcelo Wesley | UX/UI Designer e Design Engineer' },
  {
    path: 'cases/dashboard-nps',
    component: NpsDashboardCase,
    title: 'Dashboard de NPS em widgets | Marcelo Wesley',
  },
  {
    path: 'cases/landing-indicacao',
    component: LandingIndicacaoCase,
    title: 'Landing page de indicação configurável | Marcelo Wesley',
  },
  {
    path: 'cases/plano-de-tracking',
    component: PlanoDeTrackingCase,
    title: 'Um plano de tracking do zero | Marcelo Wesley',
  },
  { path: '**', redirectTo: '' },
];
