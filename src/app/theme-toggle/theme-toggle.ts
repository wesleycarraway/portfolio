import { Component, DestroyRef, DOCUMENT, afterNextRender, inject } from '@angular/core';

type Theme = 'light' | 'dark';

/**
 * Troca entre o tema claro e o escuro. O tema atual fica no atributo data-theme do <html>,
 * que o script do index.html preenche antes de a página aparecer.
 */
@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
})
export class ThemeToggle {
  private readonly document = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.paintBrowserBar();
      // Enquanto a pessoa não escolhe, o site acompanha o tema do sistema.
      const system = matchMedia('(prefers-color-scheme: dark)');
      const follow = () => {
        if (!this.savedTheme()) this.apply(system.matches ? 'dark' : 'light');
      };
      system.addEventListener('change', follow);
      destroyRef.onDestroy(() => system.removeEventListener('change', follow));
    });
  }

  protected toggle(): void {
    const next: Theme =
      this.document.documentElement.dataset['theme'] === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('tema', next);
    } catch {
      // Sem armazenamento, a troca vale só para esta visita.
    }

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('startViewTransition' in this.document && !reducedMotion) {
      this.document.startViewTransition(() => this.apply(next));
    } else {
      this.apply(next);
    }
  }

  private savedTheme(): string | null {
    try {
      return localStorage.getItem('tema');
    } catch {
      return null;
    }
  }

  private apply(theme: Theme): void {
    this.document.documentElement.dataset['theme'] = theme;
    this.paintBrowserBar();
  }

  /** A barra do navegador no celular acompanha o fundo da página. */
  private paintBrowserBar(): void {
    const background = getComputedStyle(this.document.body).backgroundColor;
    this.document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', background));
  }
}
