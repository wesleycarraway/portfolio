import { Routes } from '@angular/router';
import { LandingIndicacaoCase } from './cases/landing-indicacao/landing-indicacao';
import { PlanoDeTrackingCase } from './cases/plano-de-tracking/plano-de-tracking';
import { DesignSystemCase } from './cases/design-system/design-system';
import { NpsDashboardCase } from './cases/nps-dashboard/nps-dashboard';
import { ZapispBiCase } from './cases/zapisp-bi/zapisp-bi';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Marcelo Wesley | Design Engineer e UX/UI Designer' },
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
  {
    path: 'cases/zapisp-bi',
    component: ZapispBiCase,
    title: 'Zapisp BI: satisfação e receita na mesma tela | Marcelo Wesley',
  },
  {
    path: 'cases/design-system',
    component: DesignSystemCase,
    title: 'Um design system do zero | Marcelo Wesley',
  },
  { path: '**', redirectTo: '' },
];
