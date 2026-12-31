import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ZapispBiCase } from './zapisp-bi';

describe('ZapispBiCase', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZapispBiCase],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ZapispBiCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should tell the problem, the decisions, the screens and the usage', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual([
      'O problema',
      'O que eu decidi',
      'Como ficou',
      'O que o uso mostrou',
    ]);
  });

  it('should describe every image', () => {
    const images = Array.from(compiled.querySelectorAll('img'));
    expect(images.length).toBe(4);
    expect(images.every((img) => !!img.alt)).toBe(true);
  });
});
