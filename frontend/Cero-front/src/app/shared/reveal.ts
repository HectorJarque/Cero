import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** El elemento aparece suavemente la primera vez que entra en pantalla. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let observer: IntersectionObserver | undefined;

    afterNextRender(() => {
      // Sin observador no se oculta nada: el contenido siempre se ve.
      if (typeof IntersectionObserver === 'undefined') return;
      element.classList.add('reveal');
      observer = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        element.classList.add('shown');
        observer?.disconnect();
      });
      observer.observe(element);
    });
    inject(DestroyRef).onDestroy(() => observer?.disconnect());
  }
}
