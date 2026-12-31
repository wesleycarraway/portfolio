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

  it('should list the five cases', () => {
    expect(compiled.querySelectorAll('#cases article').length).toBe(5);
  });

  it('should link every case', () => {
    const links = Array.from(compiled.querySelectorAll('#cases article a')).map((a) =>
      a.getAttribute('href'),
    );
    expect(links).toEqual([
      '/cases/dashboard-nps',
      '/cases/design-system',
      '/cases/landing-indicacao',
      '/cases/plano-de-tracking',
      '/cases/zapisp-bi',
    ]);
  });

  it('should have the sections the header links to', () => {
    for (const id of ['cases', 'sobre', 'contato']) {
      expect(compiled.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
