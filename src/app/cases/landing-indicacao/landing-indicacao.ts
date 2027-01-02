import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Decision {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-landing-indicacao-case',
  imports: [RouterLink],
  templateUrl: './landing-indicacao.html',
})
export class LandingIndicacaoCase {
  protected readonly facts = [
    { label: $localize`Meu papel`, value: $localize`Pesquisa, UX/UI e protótipo no Figma` },
    { label: $localize`Lançamento`, value: $localize`Setembro de 2025` },
    { label: $localize`Situação`, value: $localize`Em uso pelos provedores` },
  ] as const;

  protected readonly decisions: readonly Decision[] = [
    {
      title: $localize`Nome e WhatsApp primeiro, o resto o provedor escolhe`,
      description: $localize`Cada provedor vende de um jeito, e um formulário fixo não serviria para todos. Deixei nome e WhatsApp como padrão e o provedor decide o que mais pedir. A regra veio de uma conversa com o time.`,
    },
    {
      title: $localize`Planos em lista, não em um seletor`,
      description: $localize`Com um seletor, o provedor editaria o primeiro plano e esqueceria os outros com o texto de exemplo. Com um embaixo do outro, os que faltam ficam à vista. Limitei a quatro planos.`,
    },
    {
      title: $localize`Prévia ao lado da edição`,
      description: $localize`Quem configura vê a página no computador e no celular enquanto edita, sem precisar publicar para conferir.`,
    },
  ];
}
