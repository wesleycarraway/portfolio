import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArcadePlusCase } from './arcade-plus';

describe('ArcadePlusCase', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArcadePlusCase],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ArcadePlusCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should say it is one of the first projects', () => {
    expect(compiled.querySelector('header')?.textContent).toContain('Primeiros projetos');
  });

  it('should tell the whole process, from research to lessons', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual([
      'Visão geral',
      'Entendendo o usuário',
      'Começando o design',
      'O que os testes mostraram',
      'Refinando o design',
      'O que eu aprendi',
    ]);
  });

  it('should describe every image', () => {
    const images = Array.from(compiled.querySelectorAll('img'));
    expect(images.length).toBe(11);
    expect(images.every((img) => !!img.alt)).toBe(true);
  });
});
