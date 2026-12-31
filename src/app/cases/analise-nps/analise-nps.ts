import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-analise-nps-case',
  imports: [RouterLink],
  templateUrl: './analise-nps.html',
})
export class AnaliseNpsCase {
  protected readonly facts = [
    { label: 'Meu papel', value: 'UX/UI e protótipo no Figma' },
    { label: 'Período', value: 'Janeiro de 2024, em 5 dias' },
    { label: 'Situação', value: 'Desafio de design, em protótipo' },
  ] as const;
}
