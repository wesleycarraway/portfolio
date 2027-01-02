import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AssistenteDeIaCase } from './assistente-de-ia';

describe('AssistenteDeIaCase', () => {
  let fixture: ComponentFixture<AssistenteDeIaCase>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssistenteDeIaCase],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(AssistenteDeIaCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should tell the problem, how it works, the commands, the rules and the current state', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual([
      'O problema',
      'Como funciona',
      'O que cada comando faz',
      'Cada correção vira regra',
      'Como é hoje',
    ]);
  });

  it('should show the steps of the chosen command', async () => {
    const panel = compiled.querySelector('[aria-live]')!;
    expect(panel.textContent).toContain('/adocao');
    const spec = compiled.querySelector<HTMLInputElement>('input[value="/spec"]')!;
    spec.click();
    await fixture.whenStable();
    expect(panel.textContent).toContain('/spec');
    expect(panel.textContent).not.toContain('/adocao');
    expect(panel.querySelectorAll('li').length).toBe(4);
  });

  it('should list the eleven commands', () => {
    const names = compiled.querySelector('section[aria-labelledby="comandos"]')!;
    expect(names.querySelectorAll('input[type="radio"], ul li').length).toBe(11);
  });
});
