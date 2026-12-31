import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CaseStudy {
  readonly title: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly link: string;
}

interface CraftItem {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly cases: readonly CaseStudy[] = [
    {
      title: 'Dashboard de NPS em widgets',
      summary:
        'A tela antiga mostrava a nota, mas não dizia se ela era boa. Redesenhei em widgets, testei com provedores e mudei o que não funcionou.',
      tags: ['Pesquisa', 'Teste de usabilidade', 'Dados'],
      link: '/cases/dashboard-nps',
    },
    {
      title: 'Um design system do zero',
      summary:
        'Cada tela do produto tinha o seu botão, a sua aba e a sua tabela. Criei os componentes em código, documentei no Storybook e atualizei o produto com eles.',
      tags: ['Design system', 'Angular', 'Storybook'],
      link: '/cases/design-system',
    },
    {
      title: 'Landing page de indicação configurável',
      summary:
        'A página do link de indicação coletava só nome e telefone. Redesenhei como um fluxo que o provedor monta, com planos, endereço e pagamento, e prévia ao vivo.',
      tags: ['Fluxo', 'Configurador', 'Responsivo'],
      link: '/cases/landing-indicacao',
    },
    {
      title: 'Um plano de tracking do zero',
      summary:
        'A Zapisp não tinha como medir adoção nem valor. Criei o plano de tracking do produto, e os dados passaram a orientar o que mudar.',
      tags: ['Tracking', 'Análise', 'Produto'],
      link: '/cases/plano-de-tracking',
    },
    {
      title: 'Zapisp BI: satisfação e receita na mesma tela',
      summary:
        'O provedor via os números no ERP, longe da satisfação dos clientes. Desenhei o módulo que junta os dois, acompanhei o uso e mudei o caminho até ele.',
      tags: ['Dados', 'Protótipo', 'Adoção'],
      link: '/cases/zapisp-bi',
    },
  ];

  protected readonly craft: readonly CraftItem[] = [
    {
      title: 'Design system em código',
      description:
        'Componentes em Angular documentados no Storybook, com tokens e os estados de carregando, vazio, erro e com dados definidos em cada um.',
    },
    {
      title: 'Protótipos navegáveis',
      description:
        'As telas viram protótipos em Angular antes de chegar ao time de desenvolvimento, e são eles que uso nos testes com provedores.',
    },
    {
      title: 'Product OS',
      description:
        'Repositório onde organizo pesquisas, análises e decisões de produto, para que o contexto não dependa da memória de ninguém.',
    },
  ];
}
