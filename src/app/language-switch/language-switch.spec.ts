import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { pathIn } from '../language';
import { LanguageSwitch } from './language-switch';

@Component({ template: '' })
class Page {}

describe('LanguageSwitch', () => {
  it('should lead to the same page in English and remember the choice', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'cases/zapisp-bi', component: Page }])],
    });
    localStorage.clear();
    const fixture = TestBed.createComponent(LanguageSwitch);
    await TestBed.inject(Router).navigateByUrl('/cases/zapisp-bi');
    await fixture.whenStable();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.getAttribute('href')).toBe('/en/cases/zapisp-bi');
    expect(link.textContent).toContain('View this page in English');

    link.addEventListener('click', (event) => event.preventDefault());
    link.click();
    expect(localStorage.getItem('idioma')).toBe('en');
  });

  it('should keep Portuguese at the root', () => {
    expect(pathIn('pt', '/cases/zapisp-bi')).toBe('/cases/zapisp-bi');
    expect(pathIn('en', '/')).toBe('/en/');
  });
});
