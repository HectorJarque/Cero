import { Component, inject } from '@angular/core';
import { LangService } from '../core/lang';

/** Selector de idioma con banderas dibujadas (los emojis de bandera no se ven en Windows). */
@Component({
  selector: 'app-lang-switch',
  template: `
    <button type="button" (click)="lang.lang.set('es')" [attr.aria-pressed]="lang.lang() === 'es'" aria-label="Español" title="Español">
      <svg viewBox="0 0 30 20" aria-hidden="true">
        <path fill="#c60b1e" d="M0 0h30v20H0z" />
        <path fill="#ffc400" d="M0 5h30v10H0z" />
      </svg>
    </button>
    <button type="button" (click)="lang.lang.set('en')" [attr.aria-pressed]="lang.lang() === 'en'" aria-label="English" title="English">
      <svg viewBox="0 0 30 20" aria-hidden="true">
        <path fill="#012169" d="M0 0h30v20H0z" />
        <path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20" />
        <path stroke="#c8102e" stroke-width="1.5" d="M0 0l30 20M30 0L0 20" />
        <path stroke="#fff" stroke-width="7" d="M15 0v20M0 10h30" />
        <path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30" />
      </svg>
    </button>
  `,
  styles: `
    :host { display: inline-flex; gap: .15rem; }
    button { display: grid; place-items: center; width: 2.25rem; height: 2.5rem; padding: 0; border: 0; background: none; cursor: pointer; }
    svg { width: 1.6rem; height: 1.07rem; border-radius: 2px; opacity: .45; transition: opacity .2s, scale .2s; box-shadow: 0 0 0 1px #8886; }
    button:hover svg { opacity: .8; }
    [aria-pressed='true'] svg { opacity: 1; scale: 1.1; box-shadow: 0 0 0 2px currentColor; }
  `
})
export class LangSwitch {
  protected readonly lang = inject(LangService);
}
