import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NpsDashboardCase } from './nps-dashboard';

describe('NpsDashboardCase', () => {
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NpsDashboardCase],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(NpsDashboardCase);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should tell the journey from the old screen to the new one', () => {
    const headings = Array.from(compiled.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual([
      'Como era',
      'O que os testes mudaram',
      'Como ficou',
      'O que eu faria diferente',
    ]);
  });

  it('should describe every image', () => {
    const images = Array.from(compiled.querySelectorAll('img'));
    expect(images.length).toBe(3);
    expect(images.every((img) => !!img.alt)).toBe(true);
  });
});
