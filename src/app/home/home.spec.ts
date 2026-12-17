import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Home] }).compileComponents();
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should render the name as the page title', () => {
    expect(compiled.querySelector('h1')?.textContent).toContain('Marcelo Wesley');
  });

  it('should list the four cases', () => {
    expect(compiled.querySelectorAll('#cases article').length).toBe(4);
  });

  it('should have the sections the header links to', () => {
    for (const id of ['cases', 'sobre', 'contato']) {
      expect(compiled.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
