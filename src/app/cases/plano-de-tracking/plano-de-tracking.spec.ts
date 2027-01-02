import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlanoDeTrackingCase } from './plano-de-tracking';

describe('PlanoDeTrackingCase', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanoDeTrackingCase],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(PlanoDeTrackingCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should tell the problem, the plan, the insights and the current state', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Como era', 'O plano', 'O que passamos a enxergar', 'Como é hoje']);
  });

  it('should say what changed after each insight', () => {
    const items = Array.from(compiled.querySelectorAll('section[aria-labelledby="insights"] li'));
    expect(items.length).toBe(4);
    expect(items.every((item) => item.textContent?.includes('O que mudou'))).toBe(true);
    expect(items.every((item) => item.querySelector('[role="img"][aria-label]'))).toBe(true);
  });
});
