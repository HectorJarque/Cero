import { Injectable, Signal, computed, effect, inject, signal } from '@angular/core';

export type Lang = 'es' | 'en';

const STORAGE_KEY = 'lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Almacenamiento bloqueado (modo privado): se usa el idioma del navegador.
  }
  return /^(es|ca)\b/i.test(navigator.language) ? 'es' : 'en';
}

@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>(initialLang());

  constructor() {
    effect(() => {
      const lang = this.lang();
      document.documentElement.lang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Sin almacenamiento la preferencia dura lo que dure la visita.
      }
    });
  }

  toggle(): void {
    this.lang.update(l => (l === 'es' ? 'en' : 'es'));
  }
}

/**
 * Textos de una página en los dos idiomas. TypeScript obliga a que el inglés
 * tenga las mismas claves que el español, así no puede faltar una traducción.
 */
export function texts<T>(es: T, en: NoInfer<T>): Signal<T> {
  const service = inject(LangService);
  return computed(() => (service.lang() === 'es' ? es : en));
}

export function money(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-IE', {
    style: 'currency',
    currency: 'EUR'
  }).format(value);
}

/** Minúsculas y sin acentos, para buscar. */
export function plain(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}
