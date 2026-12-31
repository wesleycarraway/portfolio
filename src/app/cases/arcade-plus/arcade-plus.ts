import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-arcade-plus-case',
  imports: [RouterLink],
  templateUrl: './arcade-plus.html',
})
export class ArcadePlusCase {
  protected readonly facts = [
    { label: 'Meu papel', value: 'Pesquisa, UX/UI e protótipo no Figma' },
    { label: 'Período', value: 'Junho a novembro de 2023' },
    { label: 'Situação', value: 'Projeto conceitual' },
  ] as const;
}
