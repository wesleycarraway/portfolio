import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Decision {
  readonly title: string;
  readonly description: string;
}

interface Insight {
  readonly id: 'listas' | 'caminho' | 'busca' | 'nps';
  readonly title: string;
  readonly seen: string;
  readonly changed: string;
}

@Component({
  selector: 'app-plano-de-tracking-case',
  imports: [RouterLink],
  templateUrl: './plano-de-tracking.html',
})
export class PlanoDeTrackingCase {
  protected readonly facts = [
    {
      label: $localize`Meu papel`,
      value: $localize`Plano de tracking, padrão de eventos e análise`,
    },
    { label: $localize`Período`, value: $localize`Agosto a dezembro de 2026` },
    { label: $localize`Situação`, value: $localize`Em uso no produto` },
    { label: $localize`Uso de IA`, value: $localize`No dia a dia` },
  ] as const;

  protected readonly decisions: readonly Decision[] = [
    {
      title: $localize`Todo evento responde a uma pergunta`,
      description: $localize`Antes de criar um evento, alguém precisa dizer que decisão ele ajuda a tomar. Se ninguém sabe, ele não entra. O plano não é uma lista de cliques.`,
    },
    {
      title: $localize`Abrir a tela não é usar`,
      description: $localize`Separei a visita da ação que mostra uso de verdade. No Zapisp BI, por exemplo, conta quem troca um indicador ou um período, não só quem abre.`,
    },
    {
      title: $localize`Um nome que qualquer pessoa entende`,
      description: $localize`Fechei com os desenvolvedores um formato só, em português. Quem lê o relatório é produto, CS e marketing, e ninguém deveria precisar traduzir.`,
    },
  ];

  protected readonly oldNames = ['nps_sent', 'nps_shoot_*', 'dashboard_*'] as const;

  protected readonly eventName = [
    {
      part: 'nps',
      label: $localize`Módulo`,
      meaning: $localize`Em que área do produto`,
      color: 'text-sky-700 dark:text-sky-400',
    },
    {
      part: 'disparo',
      label: $localize`Tela`,
      meaning: $localize`Onde aconteceu`,
      color: 'text-indigo-700 dark:text-indigo-400',
    },
    {
      part: 'conclusao',
      label: $localize`Ação`,
      meaning: $localize`O que aconteceu`,
      color: 'text-fuchsia-700 dark:text-fuchsia-400',
    },
  ] as const;

  protected readonly actions = [
    'visualizacao',
    'inicio',
    'conclusao',
    'abandono',
    'erro',
    'clique',
    'alteracao',
  ] as const;

  protected readonly routine = [
    {
      title: $localize`Antes de lançar`,
      steps: [$localize`A pergunta que o dado responde`, $localize`Os eventos`, $localize`A meta`],
    },
    {
      title: $localize`Depois de lançar`,
      steps: [
        $localize`Onde o uso para`,
        $localize`Por que para, com o CS e os provedores`,
        $localize`O novo desenho`,
      ],
    },
  ] as const;

  protected readonly insights: readonly Insight[] = [
    {
      id: 'listas',
      title: $localize`O trabalho acontece nas listas, não nas dashboards`,
      seen: $localize`As telas de lista eram abertas muito mais vezes que as dashboards do mesmo módulo.`,
      changed: $localize`Em Campanhas e na Base de clientes, levei o resumo para a lista.`,
    },
    {
      id: 'caminho',
      title: $localize`Quase ninguém fixava páginas`,
      seen: $localize`Os atalhos fixados no topo eram usados por uma parte pequena das pessoas.`,
      changed: $localize`Eles saíram, e entrou um caminho que mostra onde a pessoa está.`,
    },
    {
      id: 'busca',
      title: $localize`A busca não achava o que as pessoas procuravam`,
      seen: $localize`Metade das buscas sem resultado era por uma função que fica dentro de outra tela.`,
      changed: $localize`A busca passou a achar funções, pessoas e números, além de telas.`,
    },
    {
      id: 'nps',
      title: $localize`O NPS parava depois de começar`,
      seen: $localize`Eu supunha que o provedor travava na configuração. A maior perda era de quem já usava.`,
      changed: $localize`A prioridade passou a ser manter o uso, e não só facilitar o primeiro envio.`,
    },
  ];
}
