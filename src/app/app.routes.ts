import { Routes } from '@angular/router';
import { LandingIndicacaoCase } from './cases/landing-indicacao/landing-indicacao';
import { PlanoDeTrackingCase } from './cases/plano-de-tracking/plano-de-tracking';
import { AnaliseNpsCase } from './cases/analise-nps/analise-nps';
import { ArcadePlusCase } from './cases/arcade-plus/arcade-plus';
import { AssistenteDeIaCase } from './cases/assistente-de-ia/assistente-de-ia';
import { DesignSystemCase } from './cases/design-system/design-system';
import { NpsDashboardCase } from './cases/nps-dashboard/nps-dashboard';
import { ZapispBiCase } from './cases/zapisp-bi/zapisp-bi';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: $localize`Marcelo Wesley | Design Engineer e UX/UI Designer`,
  },
  {
    path: 'cases/dashboard-nps',
    component: NpsDashboardCase,
    title: $localize`Dashboard de NPS em widgets | Marcelo Wesley`,
  },
  {
    path: 'cases/landing-indicacao',
    component: LandingIndicacaoCase,
    title: $localize`Landing page de indicação configurável | Marcelo Wesley`,
  },
  {
    path: 'cases/plano-de-tracking',
    component: PlanoDeTrackingCase,
    title: $localize`Um plano de tracking do zero | Marcelo Wesley`,
  },
  {
    path: 'cases/zapisp-bi',
    component: ZapispBiCase,
    title: $localize`Zapisp BI: satisfação e receita na mesma tela | Marcelo Wesley`,
  },
  {
    path: 'cases/design-system',
    component: DesignSystemCase,
    title: $localize`Um design system do zero | Marcelo Wesley`,
  },
  {
    path: 'cases/assistente-de-ia',
    component: AssistenteDeIaCase,
    title: $localize`Um assistente de IA para o trabalho de produto | Marcelo Wesley`,
  },
  {
    path: 'cases/arcade-plus',
    component: ArcadePlusCase,
    title: $localize`Arcade+: um app para escolher jogos no fliperama | Marcelo Wesley`,
  },
  {
    path: 'cases/analise-nps',
    component: AnaliseNpsCase,
    title: $localize`Análise e exportação de dados de NPS | Marcelo Wesley`,
  },
  { path: '**', redirectTo: '' },
];
