import { Component } from '@angular/core';

interface CaseStudy {
  readonly title: string;
  readonly summary: string;
  readonly tags: readonly string[];
}

interface CraftItem {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  protected readonly cases: readonly CaseStudy[] = [
    {
      title: 'Dashboard de NPS em widgets',
      summary:
        'Reorganizei o dashboard de NPS do provedor em widgets e testei a leitura com provedores dentro do próprio produto, antes do lançamento.',
      tags: ['Pesquisa', 'Teste de usabilidade', 'Dados'],
    },
    {
      title: 'Landing page de indicação configurável',
      summary:
        'A página do link de indicação coletava só nome e telefone. Redesenhei como um fluxo que o provedor monta, com planos, endereço e pagamento, e prévia ao vivo.',
      tags: ['Fluxo', 'Configurador', 'Responsivo'],
    },
    {
      title: 'Medir adoção num produto sem PM',
      summary:
        'Criei o plano de tracking do produto e cruzei com dados do banco para descobrir em que ponto os provedores param de usar o NPS.',
      tags: ['Tracking', 'Análise', 'Produto'],
    },
    {
      title: 'Por que o Zapisp BI não decolou',
      summary:
        'Investiguei a adoção abaixo da meta e encontrei o gargalo antes da tela: o provedor não chegava até ela.',
      tags: ['Adoção', 'Diagnóstico'],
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
