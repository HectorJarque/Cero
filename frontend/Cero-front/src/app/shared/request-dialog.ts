import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { CONTACT_URL, Demo } from '../core/demos';
import { LangService, texts } from '../core/lang';
import { DialogDirective } from './dialog';
import { Icon } from './icon';

/** «Quiero algo así»: ayuda al visitante a escribir su petición para enviarla desde el portfolio. */
@Component({
  selector: 'app-request-dialog',
  imports: [DialogDirective, Icon],
  template: `
    @let ui = t();
    <dialog class="modal" aria-labelledby="request-title" [appOpen]="open()" (closed)="closed.emit()">
      <div class="dialog-body">
        <button type="button" class="close" (click)="closed.emit()" [attr.aria-label]="ui.close"><app-icon name="close" /></button>
        <h2 id="request-title">{{ ui.title }}</h2>
        <p>{{ ui.intro }}</p>

        <label class="field">{{ ui.business }}
          <input [value]="business()" (input)="business.set($any($event.target).value)" maxlength="80" autocomplete="off">
        </label>
        <label class="field">{{ ui.trade }}
          <input [value]="trade()" (input)="trade.set($any($event.target).value)" maxlength="120" autocomplete="off" [placeholder]="ui.tradeHint">
        </label>
        <fieldset>
          <legend>{{ ui.liked }}</legend>
          @for (feature of info().features; track $index) {
            <label><input type="checkbox" [checked]="chosen().has($index)" (change)="toggle($index)"> {{ feature }}</label>
          }
        </fieldset>
        <label class="field">{{ ui.notes }}
          <textarea rows="2" [value]="notes()" (input)="notes.set($any($event.target).value)" maxlength="500"></textarea>
        </label>

        <label class="field">{{ ui.preview }}
          <textarea class="preview" rows="7" readonly [value]="message()" #preview></textarea>
        </label>

        <a class="btn" [href]="contactUrl" target="_blank" rel="noopener" (click)="copy(preview)">{{ ui.send }} <app-icon name="arrow" /></a>
        <button type="button" class="btn btn-ghost" (click)="copy(preview)">{{ ui.copy }}</button>
        <p class="status" role="status">
          @if (result() === 'copied') { <app-icon name="check" /> {{ ui.copied }} }
          @if (result() === 'failed') { {{ ui.failed }} }
        </p>
        <p class="hint">{{ ui.how }}</p>
      </div>
    </dialog>
  `,
  styles: `
    :host { --accent: #0f6e66; --on-accent: #fff; --radius: .5rem; --line: #c9cfcd; --surface: #fff; --field: #fff; --field-ink: #15181a; }
    dialog { color: #15181a; font-family: 'Libre Franklin', sans-serif; text-align: left; width: min(34rem, 100% - 1.5rem); color-scheme: light; }
    h2 { margin: 0; font-size: 1.6rem; font-weight: 800; }
    p { margin: 0; }
    fieldset { border: 0; padding: 0; margin: 0; display: grid; gap: .25rem; }
    legend { font-weight: 600; font-size: .9rem; margin-bottom: .25rem; }
    fieldset label { display: flex; gap: .6rem; align-items: center; min-height: 2rem; }
    input[type='checkbox'] { width: 1.1rem; height: 1.1rem; accent-color: var(--accent); }
    textarea.preview { background: #f2f5f4; font-size: .9rem; line-height: 1.5; }
    .status { display: flex; gap: .4rem; align-items: center; min-height: 1.5rem; color: #0f6e66; font-weight: 600; }
    .hint { font-size: .85rem; color: #545c5a; }
  `
})
export class RequestDialog {
  readonly demo = input.required<Demo>();
  readonly open = input.required<boolean>();
  readonly closed = output<void>();

  protected readonly contactUrl = CONTACT_URL;
  private readonly lang = inject(LangService);
  protected readonly info = computed(() => this.demo()[this.lang.lang()]);

  protected readonly business = signal('');
  protected readonly trade = signal('');
  protected readonly notes = signal('');
  protected readonly chosen = linkedSignal({
    source: () => this.demo().id,
    computation: (): ReadonlySet<number> => new Set([0, 1])
  });
  protected readonly result = linkedSignal<string, '' | 'copied' | 'failed'>({ source: () => this.message(), computation: () => '' });

  protected readonly t = texts(
    {
      title: 'Quiero algo así', intro: 'Marca lo que te ha gustado y tendrás un mensaje listo para enviármelo.', close: 'Cerrar',
      business: 'Nombre de tu negocio', trade: '¿A qué se dedica?', tradeHint: 'Por ejemplo: peluquería en Benimaclet', liked: 'Lo que me interesa',
      notes: 'Algo más (opcional)', preview: 'Tu mensaje', send: 'Copiar y abrir el portfolio', copy: 'Solo copiar',
      copied: 'Copiado. Pégalo en el formulario de contacto.', failed: 'No he podido copiarlo: selecciona el texto y cópialo.',
      how: 'En el portfolio, ve a Contacto, pega el mensaje y añade tu nombre y correo.',
      hello: 'Hola Héctor, he probado la demo', want: 'y quiero algo así.', myBusiness: 'Mi negocio', does: 'A qué se dedica', interested: 'Me interesa', more: 'Además'
    },
    {
      title: 'I want this', intro: 'Tick what you liked and you will have a message ready to send me.', close: 'Close',
      business: 'Your business name', trade: 'What does it do?', tradeHint: 'For example: hairdresser in Valencia', liked: 'What I am interested in',
      notes: 'Anything else (optional)', preview: 'Your message', send: 'Copy and open the portfolio', copy: 'Just copy',
      copied: 'Copied. Paste it into the contact form.', failed: 'I could not copy it: select the text and copy it.',
      how: 'On the portfolio, go to Contact, paste the message and add your name and email.',
      hello: 'Hi Héctor, I tried the demo', want: 'and I want something like it.', myBusiness: 'My business', does: 'What it does', interested: 'I am interested in', more: 'Also'
    }
  );

  protected readonly message = computed(() => {
    const ui = this.t();
    const features = this.info().features.filter((_, i) => this.chosen().has(i));
    return [
      `${ui.hello} «${this.demo().brand}» (${this.info().kind}) ${ui.want}`,
      '',
      this.business().trim() && `${ui.myBusiness}: ${this.business().trim()}`,
      this.trade().trim() && `${ui.does}: ${this.trade().trim()}`,
      features.length ? `${ui.interested}:\n${features.map(f => `- ${f}`).join('\n')}` : '',
      this.notes().trim() && `${ui.more}: ${this.notes().trim()}`
    ].filter((line, i) => i === 1 || line).join('\n');
  });

  protected toggle(index: number): void {
    this.chosen.update(set => {
      const next = new Set(set);
      if (!next.delete(index)) next.add(index);
      return next;
    });
  }

  protected async copy(preview: HTMLTextAreaElement): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.message());
      this.result.set('copied');
    } catch {
      preview.select();
      this.result.set('failed');
    }
  }
}
