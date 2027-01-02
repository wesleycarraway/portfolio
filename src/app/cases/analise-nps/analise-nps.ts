import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-analise-nps-case',
  imports: [RouterLink],
  templateUrl: './analise-nps.html',
})
export class AnaliseNpsCase {
  protected readonly facts = [
    { label: $localize`Meu papel`, value: $localize`UX/UI e protótipo no Figma` },
    { label: $localize`Período`, value: $localize`Janeiro de 2024, em 5 dias` },
    { label: $localize`Situação`, value: $localize`Desafio de design, em protótipo` },
  ] as const;
}
