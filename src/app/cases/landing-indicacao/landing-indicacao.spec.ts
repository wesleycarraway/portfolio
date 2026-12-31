import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LandingIndicacaoCase } from './landing-indicacao';

describe('LandingIndicacaoCase', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingIndicacaoCase],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(LandingIndicacaoCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should tell the problem, the decisions and the result', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual([
      'Como era',
      'O que eu decidi',
      'Como ficou',
      'O que esse projeto mudou',
    ]);
  });

  it('should describe every image', () => {
    const images = Array.from(compiled.querySelectorAll('img'));
    expect(images.length).toBe(3);
    expect(images.every((img) => !!img.alt)).toBe(true);
  });
});
