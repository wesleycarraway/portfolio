import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should render the name as the page title', () => {
    expect(compiled.querySelector('h1')?.textContent).toContain('Marcelo Wesley');
  });

  it('should separate the recent projects from the first ones', () => {
    const groups = Array.from(compiled.querySelectorAll('#cases section')).map((section) => [
      section.querySelector('h3')?.textContent?.trim(),
      Array.from(section.querySelectorAll('article a')).map((a) => a.getAttribute('href')),
    ]);
    expect(groups).toEqual([
      [
        'Projetos recentes',
        [
          '/cases/dashboard-nps',
          '/cases/assistente-de-ia',
          '/cases/design-system',
          '/cases/plano-de-tracking',
          '/cases/zapisp-bi',
          '/cases/landing-indicacao',
        ],
      ],
      ['Primeiros projetos', ['/cases/arcade-plus', '/cases/analise-nps']],
    ]);
  });

  it('should show a thumbnail for every case', () => {
    const articles = Array.from(compiled.querySelectorAll('#cases article'));
    expect(articles.length).toBe(8);
    for (const article of articles) {
      const slug = article.querySelector('a')?.getAttribute('href')?.split('/').pop();
      expect(article.querySelector('img')?.getAttribute('src')).toBe(`/miniaturas/${slug}.webp`);
    }
  });

  it('should show the drawings, each with a description', () => {
    const images = Array.from(compiled.querySelectorAll('#desenhos img'));
    expect(images.length).toBe(5);
    for (const image of images) {
      expect(image.getAttribute('alt')).toBeTruthy();
    }
  });

  it('should offer the resume as a download', () => {
    const link = compiled.querySelector('#sobre a[download]');
    expect(link?.getAttribute('href')).toBe('/curriculo-marcelo-wesley.pdf');
    expect(link?.textContent).toContain('Baixar currículo');
  });

  it('should have the sections the header links to', () => {
    for (const id of ['cases', 'sobre', 'contato']) {
      expect(compiled.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
