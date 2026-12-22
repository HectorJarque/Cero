import { DestroyRef, inject, signal } from '@angular/core';

/** Simula la espera de un envío real: muestra la carga e impide enviar dos veces. */
export function pending(delay = 900) {
  const busy = signal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  inject(DestroyRef).onDestroy(() => clearTimeout(timer));

  return {
    busy: busy.asReadonly(),
    run(done: () => void): void {
      if (busy()) return;
      busy.set(true);
      timer = setTimeout(() => {
        busy.set(false);
        done();
      }, delay);
    }
  };
}
