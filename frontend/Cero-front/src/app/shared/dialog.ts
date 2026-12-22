import { Directive, ElementRef, effect, inject, input, output } from '@angular/core';

/** Sincroniza un <dialog> nativo con una señal: foco atrapado, Escape y clic fuera incluidos. */
@Directive({
  selector: 'dialog[appOpen]',
  host: {
    '(close)': 'closed.emit()',
    '(click)': 'onClick($event)'
  }
})
export class DialogDirective {
  readonly appOpen = input.required<boolean>();
  readonly closed = output<void>();

  private readonly element = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;

  constructor() {
    effect(() => {
      const open = this.appOpen();
      if (open && !this.element.open) {
        this.element.showModal?.();
      } else if (!open && this.element.open) {
        this.element.close();
      }
    });
  }

  onClick(event: MouseEvent): void {
    // El clic en el fondo llega con el propio <dialog> como destino.
    if (event.target === this.element) this.element.close();
  }
}
