import { Component, signal } from '@angular/core';

type Field = 'name' | 'email' | 'message';
type Status = 'idle' | 'sending' | 'sent' | 'failed';

/** Chave do Web3Forms. É pública por definição: só diz para qual e-mail a mensagem vai. */
export const ACCESS_KEY = '21932e7d-9982-4e50-b10e-a88f38d8371c';

/**
 * Formulário de contato. O site é estático, então quem entrega o e-mail é o Web3Forms.
 * Sem JavaScript, o navegador envia o mesmo formulário direto para eles.
 */
@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  protected readonly accessKey = ACCESS_KEY;
  protected readonly endpoint = 'https://api.web3forms.com/submit';
  protected readonly status = signal<Status>('idle');
  protected readonly errors = signal<Partial<Record<Field, string>>>({});

  protected readonly fieldClass =
    'mt-2 block w-full rounded-lg border border-zinc-400 bg-white px-3 py-2 text-base text-zinc-900 transition-colors hover:border-zinc-500 aria-invalid:border-red-600 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500 dark:aria-invalid:border-red-400';

  protected async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.status() === 'sending') return;

    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    const errors = this.validate(data);
    this.errors.set(errors);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      this.status.set('idle');
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    this.status.set('sending');
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        // O Web3Forms só responde em JSON quando recebe JSON. Com FormData, devolve uma página HTML.
        body: JSON.stringify(Object.fromEntries(data)),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(15_000),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error('Mensagem recusada');
      form.reset();
      this.status.set('sent');
    } catch {
      // O texto continua nos campos, para a pessoa poder tentar de novo.
      this.status.set('failed');
    }
  }

  protected clearError(field: Field): void {
    if (this.errors()[field]) this.errors.update((errors) => ({ ...errors, [field]: undefined }));
    if (this.status() !== 'sending') this.status.set('idle');
  }

  private validate(data: FormData): Partial<Record<Field, string>> {
    const value = (field: Field) => String(data.get(field) ?? '').trim();
    const errors: Partial<Record<Field, string>> = {};
    if (!value('name')) errors.name = $localize`Escreva seu nome.`;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) {
      errors.email = $localize`Escreva um e-mail válido, como nome@empresa.com.`;
    }
    if (!value('message')) errors.message = $localize`Escreva sua mensagem.`;
    return errors;
  }
}
