import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Finding {
  readonly title: string;
  readonly found: string;
  readonly changed: string;
}

@Component({
  selector: 'app-nps-dashboard-case',
  imports: [RouterLink],
  templateUrl: './nps-dashboard.html',
})
export class NpsDashboardCase {
  protected readonly facts = [
    { label: $localize`Meu papel`, value: $localize`Pesquisa, UX/UI e protótipo em Angular` },
    { label: $localize`Período`, value: $localize`Outubro a dezembro de 2026` },
    { label: $localize`Situação`, value: $localize`Protótipo testado com provedores` },
    { label: $localize`Uso de IA`, value: $localize`No dia a dia` },
  ] as const;

  protected readonly findings: readonly Finding[] = [
    {
      title: $localize`A cor falava mais alto que o número`,
      found: $localize`Na primeira rodada, menos da metade soube dizer se a nota era boa ou ruim. Muita gente via vermelho e respondia "ruim" para uma nota acima da maioria dos provedores do mesmo porte, e ainda achava a tarefa fácil.`,
      changed: $localize`As cores passaram a seguir a meta, e o card ganhou o veredito escrito: "Abaixo da meta de 70".`,
    },
    {
      title: $localize`O filtro esquecido enganava`,
      found: $localize`Algumas pessoas liam o gráfico certo com o filtro errado, porque o aviso ficava só no topo, longe do número.`,
      changed: $localize`Cada widget passou a mostrar, ao lado do título, o filtro que está valendo ali.`,
    },
    {
      title: $localize`Poucas respostas, muita certeza`,
      found: $localize`Um mês com sete respostas era lido como nota firme. Coloquei um aviso, e mesmo assim só metade das pessoas acertou essa tarefa na rodada com provedores.`,
      changed: $localize`Agora uma frase embaixo do gráfico diz quantos meses têm poucas respostas e qual nota usar para decidir. Essa versão ainda não foi testada.`,
    },
  ];
}
