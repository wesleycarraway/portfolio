import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CaseStudy {
  readonly title: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly link: string;
}

interface CaseGroup {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly cases: readonly CaseStudy[];
}

interface CraftItem {
  readonly title: string;
  readonly description: string;
}

interface Drawing {
  readonly technique: 'Digital' | 'Grafite';
  readonly alt: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly caseGroups: readonly CaseGroup[] = [
    {
      id: 'projetos-recentes',
      title: 'Projetos recentes',
      description:
        'Sou designer e programador. Desenho a interface, escrevo o código e uso IA no dia a dia para ir mais rápido.',
      cases: [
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
        {
          title: 'Landing page de indicação configurável',
          summary:
            'A página do link de indicação coletava só nome e telefone. Redesenhei como um fluxo que o provedor monta, com planos, endereço e pagamento, e prévia ao vivo.',
          tags: ['Fluxo', 'Configurador', 'Responsivo'],
          link: '/cases/landing-indicacao',
        },
      ],
    },
    {
      id: 'primeiros-projetos',
      title: 'Primeiros projetos',
      description:
        'De quando eu estava migrando do desenvolvimento para UX. Mostram de onde eu parti.',
      cases: [
        {
          title: 'Arcade+: um app para escolher jogos no fliperama',
          summary:
            'Meu primeiro projeto de UX do começo ao fim, com entrevistas, wireframes no papel e dois testes de usabilidade.',
          tags: ['Pesquisa', 'App', 'Figma'],
          link: '/cases/arcade-plus',
        },
        {
          title: 'Análise e exportação de dados de NPS',
          summary:
            'O desafio do processo seletivo da Zapisp, feito em cinco dias. Anos depois, redesenhei o mesmo tema no produto.',
          tags: ['Desafio', 'Teste de usabilidade', 'Figma'],
          link: '/cases/analise-nps',
        },
      ],
    },
  ];

  protected readonly drawings: readonly Drawing[] = [
    {
      technique: 'Digital',
      alt: 'Desenho em hachuras de um barco à vela na chuva, com uma baleia subindo logo abaixo dele.',
      src: '/desenhos/jonas.webp',
      width: 650,
      height: 912,
    },
    {
      technique: 'Digital',
      alt: 'Desenho das seis peças da armadura, cada uma com seu nome: capacete da salvação, couraça da justiça, espada do Espírito, calçados do evangelho da paz, escudo da fé e cinto da verdade.',
      src: '/desenhos/armadura.webp',
      width: 694,
      height: 973,
    },
    {
      technique: 'Digital',
      alt: 'Desenho de uma pessoa andando em direção à luz, por um caminho com lanternas dos dois lados.',
      src: '/desenhos/lampada.webp',
      width: 183,
      height: 258,
    },
    {
      technique: 'Grafite',
      alt: 'Desenho a lápis de uma mulher de cabelo curto, com um casaco caído nos braços.',
      src: '/desenhos/figura.webp',
      width: 424,
      height: 599,
    },
    {
      technique: 'Grafite',
      alt: 'Desenho a lápis de um guerreiro de armadura, com as mãos apoiadas em uma espada grande.',
      src: '/desenhos/guerreiro.webp',
      width: 333,
      height: 573,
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
