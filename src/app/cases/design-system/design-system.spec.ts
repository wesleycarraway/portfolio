import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DesignSystemCase } from './design-system';

describe('DesignSystemCase', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignSystemCase],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(DesignSystemCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should tell the before and after, the decisions, the result and the lessons', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual([
      'Antes e depois',
      'O que eu decidi',
      'Como ficou',
      'O que eu aprendi',
    ]);
  });

  it('should describe every image', () => {
    const images = Array.from(compiled.querySelectorAll('img'));
    expect(images.length).toBe(5);
    expect(images.every((img) => !!img.alt)).toBe(true);
  });
});
