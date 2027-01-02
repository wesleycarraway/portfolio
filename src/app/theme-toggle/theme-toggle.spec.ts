import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  let fixture: ComponentFixture<ThemeToggle>;
  let changeSystemTheme: (dark: boolean) => void;
  const root = document.documentElement;

  beforeEach(async () => {
    let listener: () => void = () => undefined;
    const system = {
      matches: false,
      addEventListener: (_: string, callback: () => void) => (listener = callback),
      removeEventListener: () => undefined,
    };
    vi.stubGlobal('matchMedia', () => system);
    changeSystemTheme = (dark) => {
      system.matches = dark;
      listener();
    };
    localStorage.clear();
    root.dataset['theme'] = 'light';
    fixture = TestBed.createComponent(ThemeToggle);
    await fixture.whenStable();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('should switch the theme and remember the choice', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    button.click();
    expect(root.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('tema')).toBe('dark');
    button.click();
    expect(root.dataset['theme']).toBe('light');
    expect(localStorage.getItem('tema')).toBe('light');
  });

  it('should follow the system only until a theme is chosen', () => {
    changeSystemTheme(true);
    expect(root.dataset['theme']).toBe('dark');
    fixture.nativeElement.querySelector('button').click();
    changeSystemTheme(true);
    expect(root.dataset['theme']).toBe('light');
  });
});
