import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Decision {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-zapisp-bi-case',
  imports: [RouterLink],
  templateUrl: './zapisp-bi.html',
})
export class ZapispBiCase {
  protected readonly facts = [
    {
      label: $localize`Meu papel`,
      value: $localize`UX/UI, protótipo em Angular e análise de adoção`,
    },
    { label: $localize`Período`, value: $localize`Agosto a dezembro de 2026` },
    { label: $localize`Situação`, value: $localize`Em produção desde outubro de 2026` },
    { label: $localize`Uso de IA`, value: $localize`No dia a dia` },
  ] as const;

  protected readonly decisions: readonly Decision[] = [
    {
      title: $localize`Mostrar juntos, sem dizer que um causou o outro`,
      description: $localize`A tela diz que a nota e a receita subiram no mesmo período, e para aí. Sem ligar cada resposta a um contrato, afirmar causa seria prometer o que o dado não prova.`,
    },
    {
      title: $localize`Uma aba só para o que está piorando`,
      description: $localize`Um mês ruim pode ser só oscilação. O indicador entra na aba "Em risco" quando piora três meses seguidos, e o provedor não precisa procurar o problema entre os cartões.`,
    },
    {
      title: $localize`Palavras do provedor, não siglas`,
      description: $localize`Troquei termos como MRR por "Receita mensal", e cada número explica de onde vem e o que entra na conta.`,
    },
  ];
}
