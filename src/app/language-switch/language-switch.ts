import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { LANGUAGE, Language, pathIn } from '../language';

/** Leva para a mesma página no outro idioma e guarda a escolha para as próximas visitas. */
@Component({
  selector: 'app-language-switch',
  templateUrl: './language-switch.html',
})
export class LanguageSwitch {
  private readonly router = inject(Router);

  protected readonly language = LANGUAGE;
  protected readonly other: Language = LANGUAGE === 'pt' ? 'en' : 'pt';
  protected readonly href = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => pathIn(this.other, event.urlAfterRedirects)),
    ),
    { initialValue: pathIn(this.other, this.router.url) },
  );

  protected remember(): void {
    try {
      localStorage.setItem('idioma', this.other);
    } catch {
      // Sem armazenamento, a troca vale só para esta página.
    }
  }
}
