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
    { label: 'Meu papel', value: 'Design, componentes em Angular e documentação' },
    { label: 'Período', value: 'Desde abril de 2026' },
    { label: 'Situação', value: 'Em uso no produto e em evolução' },
    { label: 'Uso de IA', value: 'No dia a dia' },
  ] as const;

  protected readonly decisions: readonly Decision[] = [
    {
      title: 'O componente é código, não desenho',
      description:
        'Escrevi cada componente em Angular e documentei no Storybook. Quem consulta vê o componente funcionando, com as variações e as opções, e não uma imagem dele.',
    },
    {
      title: 'Cor só quando ela diz alguma coisa',
      description:
        'A cor principal virou preto. Vermelho, âmbar e verde ficaram para risco, alerta e o que está em dia, e assim o que precisa de atenção aparece primeiro.',
    },
    {
      title: 'Quatro estados, não só a tela bonita',
      description:
        'Um gráfico nasce com dados, carregando, vazio e com erro. O vazio diz o que fazer, porque para quem nunca usou um módulo ele é a primeira tela.',
    },
  ];
}
