import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Decision {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-design-system-case',
  imports: [RouterLink],
  templateUrl: './design-system.html',
})
export class DesignSystemCase {
  protected readonly facts = [
    {
      label: $localize`Meu papel`,
      value: $localize`Design, componentes em Angular e documentação`,
    },
    { label: $localize`Período`, value: $localize`Desde abril de 2026` },
    { label: $localize`Situação`, value: $localize`Em uso no produto e em evolução` },
    { label: $localize`Uso de IA`, value: $localize`No dia a dia` },
  ] as const;

  protected readonly decisions: readonly Decision[] = [
    {
      title: $localize`O componente é código, não desenho`,
      description: $localize`Escrevi cada componente em Angular e documentei no Storybook. Quem consulta vê o componente funcionando, com as variações e as opções, e não uma imagem dele.`,
    },
    {
      title: $localize`Cor só quando ela diz alguma coisa`,
      description: $localize`A cor principal virou preto. Vermelho, âmbar e verde ficaram para risco, alerta e o que está em dia, e assim o que precisa de atenção aparece primeiro.`,
    },
    {
      title: $localize`Quatro estados, não só a tela bonita`,
      description: $localize`Um gráfico nasce com dados, carregando, vazio e com erro. O vazio diz o que fazer, porque para quem nunca usou um módulo ele é a primeira tela.`,
    },
  ];
}
