import { Component, DOCUMENT, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { ImageViewer } from './image-viewer/image-viewer';
import { LANGUAGE, pathIn } from './language';
import { LanguageSwitch } from './language-switch/language-switch';
import { ThemeToggle } from './theme-toggle/theme-toggle';

/** Endereço público, usado nos links que dizem ao Google que as duas versões são a mesma página. */
const SITE_URL = 'https://portfolio-vert-xi-20.vercel.app';

@Component({
  selector: 'app-root',
  imports: [ImageViewer, LanguageSwitch, RouterLink, RouterOutlet, ThemeToggle],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly year = new Date().getFullYear();

  constructor() {
    inject(Meta).updateTag({
      name: 'description',
      content: $localize`Marcelo Wesley, Design Engineer e UX/UI Designer. Desenho interfaces, testo com quem usa e entrego em código.`,
    });
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.linkLanguages(event.urlAfterRedirects.split(/[?#]/)[0]));
  }

  // Com <base href="/">, o href "#conteudo" levaria para a home; por isso o foco vai pelo clique.
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }

  private linkLanguages(path: string): void {
    this.setHeadLink('canonical', null, pathIn(LANGUAGE, path));
    this.setHeadLink('alternate', 'pt-BR', pathIn('pt', path));
    this.setHeadLink('alternate', 'en', pathIn('en', path));
  }

  private setHeadLink(rel: string, hreflang: string | null, path: string): void {
    const selector = `link[rel="${rel}"]${hreflang ? `[hreflang="${hreflang}"]` : ''}`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', SITE_URL + path);
  }
}
