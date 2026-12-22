import { Injectable, effect, signal } from '@angular/core';

const STORAGE_KEY = 'theme';

function initialDark(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved === 'dark';
  } catch {
    // Sin almacenamiento se sigue la preferencia del sistema.
  }
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Modo claro u oscuro de la portada. Cada demo tiene sus propios colores. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly dark = signal(initialDark());

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, this.dark() ? 'dark' : 'light');
      } catch {
        // La preferencia dura lo que dure la visita.
      }
    });
  }
}
