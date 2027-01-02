import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-arcade-plus-case',
  imports: [RouterLink],
  templateUrl: './arcade-plus.html',
})
export class ArcadePlusCase {
  protected readonly facts = [
    { label: $localize`Meu papel`, value: $localize`Pesquisa, UX/UI e protótipo no Figma` },
    { label: $localize`Período`, value: $localize`Junho a novembro de 2023` },
    { label: $localize`Situação`, value: $localize`Projeto conceitual` },
  ] as const;
}
