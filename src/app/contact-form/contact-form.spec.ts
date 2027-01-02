import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  let fixture: ComponentFixture<ContactForm>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.unstubAllGlobals());

  function control(name: string): HTMLInputElement {
    return element.querySelector(`[name="${name}"]`) as HTMLInputElement;
  }

  function fill(values: Record<string, string>): void {
    for (const [name, value] of Object.entries(values)) {
      control(name).value = value;
      control(name).dispatchEvent(new Event('input'));
    }
  }

  async function submit(): Promise<void> {
    element.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
  }

  const valid = { name: 'Ana', email: 'ana@empresa.com', message: 'Oi, Marcelo.' };
  const status = () => element.querySelector('[role="status"]')?.textContent?.trim();

  it('should explain each empty field and send nothing', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    await submit();
    expect(fetchMock).not.toHaveBeenCalled();
    for (const name of ['name', 'email', 'message']) {
      expect(control(name).getAttribute('aria-invalid')).toBe('true');
      const error = element.querySelector(`#${control(name).getAttribute('aria-describedby')}`);
      expect(error?.textContent).toContain('Escreva');
    }
  });

  it('should reject an invalid email and clear the error when it is edited', async () => {
    vi.stubGlobal('fetch', vi.fn());
    fill({ ...valid, email: 'ana@empresa' });
    await submit();
    expect(control('email').getAttribute('aria-invalid')).toBe('true');
    expect(control('name').getAttribute('aria-invalid')).toBeNull();
    fill({ email: 'ana@empresa.com' });
    await fixture.whenStable();
    expect(control('email').getAttribute('aria-invalid')).toBeNull();
  });

  it('should send the message, confirm it and empty the fields', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    vi.stubGlobal('fetch', fetchMock);
    fill(valid);
    await submit();
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.web3forms.com/submit');
    expect(options.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(options.body)).toMatchObject(valid);
    expect(status()).toContain('Mensagem enviada');
    expect(control('message').value).toBe('');
  });

  it('should keep the text when the service refuses it or is offline', async () => {
    for (const fetchMock of [
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({ success: false }) }),
      vi.fn().mockRejectedValue(new TypeError('offline')),
    ]) {
      vi.stubGlobal('fetch', fetchMock);
      fill(valid);
      await submit();
      expect(status()).toContain('Não consegui enviar');
      expect(control('message').value).toBe(valid.message);
    }
  });
});
