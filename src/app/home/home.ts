import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactForm } from '../contact-form/contact-form';
import { LANGUAGE } from '../language';

interface CaseStudy {
  readonly title: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly link: string;
  readonly thumbnail: string;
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
  readonly technique: string;
  readonly alt: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

@Component({
  selector: 'app-home',
  imports: [ContactForm, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly resume =
    LANGUAGE === 'en' ? '/resume-marcelo-wesley.pdf' : '/curriculo-marcelo-wesley.pdf';

  protected readonly caseGroups: readonly CaseGroup[] = [
    {
      id: 'projetos-recentes',
      title: $localize`Projetos recentes`,
      description: $localize`Sou designer e programador. Desenho a interface, escrevo o código e uso IA no dia a dia para ir mais rápido.`,
      cases: [
        {
          title: $localize`Dashboard de NPS em widgets`,
          summary: $localize`A tela antiga mostrava a nota, mas não dizia se ela era boa. Redesenhei em widgets, testei com provedores e mudei o que não funcionou.`,
          tags: [$localize`Pesquisa`, $localize`Teste de usabilidade`, $localize`Dados`],
          link: '/cases/dashboard-nps',
          thumbnail: '/miniaturas/dashboard-nps.webp',
        },
        {
          title: $localize`Um assistente de IA para o trabalho de produto`,
          summary: $localize`Montei no Claude Code um assistente que conhece o produto, consulta os dados de uso e aprende com cada correção. Ele me ajuda da pesquisa à especificação.`,
          tags: [$localize`IA`, $localize`Claude Code`, $localize`Processo`],
          link: '/cases/assistente-de-ia',
          thumbnail: '/miniaturas/assistente-de-ia.webp',
        },
        {
          title: $localize`Um design system do zero`,
          summary: $localize`Cada tela do produto tinha o seu botão, a sua aba e a sua tabela. Criei os componentes em código, documentei no Storybook e atualizei o produto com eles.`,
          tags: [$localize`Design system`, $localize`Angular`, $localize`Storybook`],
          link: '/cases/design-system',
          thumbnail: '/miniaturas/design-system.webp',
        },
        {
          title: $localize`Um plano de tracking do zero`,
          summary: $localize`A Zapisp não tinha como medir adoção nem valor. Criei o plano de tracking do produto, e os dados passaram a orientar o que mudar.`,
          tags: [$localize`Tracking`, $localize`Análise`, $localize`Produto`],
          link: '/cases/plano-de-tracking',
          thumbnail: $localize`:Miniatura com os nomes das partes em cada idioma:/miniaturas/plano-de-tracking.webp`,
        },
        {
          title: $localize`Zapisp BI: satisfação e receita na mesma tela`,
          summary: $localize`O provedor via os números no ERP, longe da satisfação dos clientes. Desenhei o módulo que junta os dois, acompanhei o uso e mudei o caminho até ele.`,
          tags: [$localize`Dados`, $localize`Protótipo`, $localize`Adoção`],
          link: '/cases/zapisp-bi',
          thumbnail: '/miniaturas/zapisp-bi.webp',
        },
        {
          title: $localize`Landing page de indicação configurável`,
          summary: $localize`A página do link de indicação coletava só nome e telefone. Redesenhei como um fluxo que o provedor monta, com planos, endereço e pagamento, e prévia ao vivo.`,
          tags: [$localize`Fluxo`, $localize`Configurador`, $localize`Responsivo`],
          link: '/cases/landing-indicacao',
          thumbnail: '/miniaturas/landing-indicacao.webp',
        },
      ],
    },
    {
      id: 'primeiros-projetos',
      title: $localize`Primeiros projetos`,
      description: $localize`De quando eu estava migrando do desenvolvimento para UX. Mostram de onde eu parti.`,
      cases: [
        {
          title: $localize`Arcade+: um app para escolher jogos no fliperama`,
          summary: $localize`Meu primeiro projeto de UX do começo ao fim, com entrevistas, wireframes no papel e dois testes de usabilidade.`,
          tags: [$localize`Pesquisa`, $localize`App`, $localize`Figma`],
          link: '/cases/arcade-plus',
          thumbnail: '/miniaturas/arcade-plus.webp',
        },
        {
          title: $localize`Análise e exportação de dados de NPS`,
          summary: $localize`O desafio do processo seletivo da Zapisp, feito em cinco dias. Anos depois, redesenhei o mesmo tema no produto.`,
          tags: [$localize`Desafio`, $localize`Teste de usabilidade`, $localize`Figma`],
          link: '/cases/analise-nps',
          thumbnail: '/miniaturas/analise-nps.webp',
        },
      ],
    },
  ];

  protected readonly drawings: readonly Drawing[] = [
    {
      technique: $localize`Digital`,
      alt: $localize`Desenho em hachuras de um barco à vela na chuva, com uma baleia subindo logo abaixo dele.`,
      src: '/desenhos/jonas.webp',
      width: 650,
      height: 912,
    },
    {
      technique: $localize`Digital`,
      alt: $localize`Desenho das seis peças da armadura, cada uma com seu nome: capacete da salvação, couraça da justiça, espada do Espírito, calçados do evangelho da paz, escudo da fé e cinto da verdade.`,
      src: '/desenhos/armadura.webp',
      width: 694,
      height: 973,
    },
    {
      technique: $localize`Digital`,
      alt: $localize`Desenho de uma pessoa andando em direção à luz, por um caminho com lanternas dos dois lados.`,
      src: '/desenhos/lampada.webp',
      width: 183,
      height: 258,
    },
    {
      technique: $localize`Grafite`,
      alt: $localize`Desenho a lápis de uma mulher de cabelo curto, com um casaco caído nos braços.`,
      src: '/desenhos/figura.webp',
      width: 424,
      height: 599,
    },
    {
      technique: $localize`Grafite`,
      alt: $localize`Desenho a lápis de um guerreiro de armadura, com as mãos apoiadas em uma espada grande.`,
      src: '/desenhos/guerreiro.webp',
      width: 333,
      height: 573,
    },
  ];

  protected readonly craft: readonly CraftItem[] = [
    {
      title: $localize`Design system em código`,
      description: $localize`Componentes em Angular documentados no Storybook, com tokens e os estados de carregando, vazio, erro e com dados definidos em cada um.`,
    },
    {
      title: $localize`Protótipos navegáveis`,
      description: $localize`As telas viram protótipos em Angular antes de chegar ao time de desenvolvimento, e são eles que uso nos testes com provedores.`,
    },
    {
      title: $localize`Product OS`,
      description: $localize`Repositório onde organizo pesquisas, análises e decisões de produto, para que o contexto não dependa da memória de ninguém.`,
    },
  ];
}
