import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Decision {
  readonly title: string;
  readonly description: string;
}

interface Insight {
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
    { label: 'Meu papel', value: 'Plano de tracking, padrão de eventos e análise' },
    { label: 'Período', value: 'Agosto a dezembro de 2026' },
    { label: 'Situação', value: 'Em uso no produto' },
    { label: 'Uso de IA', value: 'No dia a dia' },
  ] as const;

  protected readonly decisions: readonly Decision[] = [
    {
      title: 'Todo evento responde a uma pergunta',
      description:
        'Antes de criar um evento, alguém precisa dizer que decisão ele ajuda a tomar. Se ninguém sabe, ele não entra. O plano não é uma lista de cliques.',
    },
    {
      title: 'Abrir a tela não é usar',
      description:
        'Separei a visita da ação que mostra uso de verdade. No Zapisp BI, por exemplo, conta quem troca um indicador ou um período, não só quem abre.',
    },
    {
      title: 'Um nome que qualquer pessoa entende',
      description:
        'Fechei com os desenvolvedores um formato só, em português. Quem lê o relatório é produto, CS e marketing, e ninguém deveria precisar traduzir.',
    },
  ];

  protected readonly eventName = [
    { part: 'nps', label: 'Módulo', meaning: 'Em que área do produto' },
    { part: 'disparo', label: 'Tela', meaning: 'Onde aconteceu' },
    { part: 'conclusao', label: 'Ação', meaning: 'O que aconteceu' },
  ] as const;

  protected readonly insights: readonly Insight[] = [
    {
      title: 'O trabalho acontece nas listas, não nas dashboards',
      seen: 'As telas de lista eram abertas muito mais vezes que as dashboards do mesmo módulo.',
      changed: 'Em Campanhas e na Base de clientes, levei o resumo para a lista.',
    },
    {
      title: 'Quase ninguém fixava páginas',
      seen: 'Os atalhos fixados no topo eram usados por uma parte pequena das pessoas.',
      changed: 'Eles saíram, e entrou um caminho que mostra onde a pessoa está.',
    },
    {
      title: 'A busca não achava o que as pessoas procuravam',
      seen: 'Metade das buscas sem resultado era por uma função que fica dentro de outra tela.',
      changed: 'A busca passou a achar funções, pessoas e números, além de telas.',
    },
    {
      title: 'O NPS parava depois de começar',
      seen: 'Eu supunha que o provedor travava na configuração. A maior perda era de quem já usava.',
      changed: 'A prioridade passou a ser manter o uso, e não só facilitar o primeiro envio.',
    },
  ];
}
