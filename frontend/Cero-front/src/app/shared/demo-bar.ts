import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEMOS, DemoId } from '../core/demos';
import { GuideService } from '../core/guide';
import { LangService, texts } from '../core/lang';
import { Icon } from './icon';
import { LangSwitch } from './lang-switch';
import { RequestDialog } from './request-dialog';

type Card = 'none' | 'teaser' | 'tasks' | 'complete';

/** Barra flotante de Kallik: es lo único común a todas las demos. */
@Component({
  selector: 'app-demo-bar',
  imports: [RouterLink, Icon, LangSwitch, RequestDialog],
  host: { '(document:keydown.escape)': 'card.set("none")' },
  template: `
    @let ui = t();
    @switch (card()) {
      @case ('teaser') {
        <section class="card teaser">
          <button type="button" class="x" (click)="card.set('none')" [attr.aria-label]="ui.close"><app-icon name="close" /></button>
          <p class="tag">{{ ui.tag }}</p>
          <h2>{{ ui.teaser }}</h2>
          <p>{{ info().summary }}</p>
          <button type="button" class="main" (click)="card.set('tasks')">{{ ui.see }} <app-icon name="arrow" /></button>
        </section>
      }
      @case ('tasks') {
        <section class="card" id="demo-tasks">
          <button type="button" class="x" (click)="card.set('none')" [attr.aria-label]="ui.close"><app-icon name="close" /></button>
          <p class="tag">{{ info().kind }} · {{ info().forWho }}</p>
          <h2>{{ ui.three }}</h2>
          <ol>
            @for (task of info().tasks; track $index) {
              <li [class.done]="guide.isDone(demo().id, $index)">
                <span class="mark">
                  @if (guide.isDone(demo().id, $index)) { <app-icon name="check" /> } @else { {{ $index + 1 }} }
                </span>
                <span>{{ task }}</span>
                @if (guide.isDone(demo().id, $index)) { <span class="sr-only">({{ ui.done }})</span> }
              </li>
            }
          </ol>
          <p class="note">{{ ui.fake }}</p>
        </section>
      }
      @case ('complete') {
        <section class="card" role="status">
          <button type="button" class="x" (click)="card.set('none')" [attr.aria-label]="ui.close"><app-icon name="close" /></button>
          <p class="tag">3/3</p>
          <h2>{{ ui.all3 }}</h2>
          <p>{{ ui.all3Text }}</p>
          <button type="button" class="main" (click)="ask()">{{ ui.want }} <app-icon name="arrow" /></button>
        </section>
      }
    }
    <nav class="bar" [attr.aria-label]="ui.barLabel">
      <a routerLink="/" class="item" [attr.aria-label]="ui.all"><app-icon name="back" /><span class="wide">{{ ui.all }}</span></a>
      <button type="button" class="item" (click)="card.set(card() === 'tasks' ? 'none' : 'tasks')"
              [attr.aria-expanded]="card() === 'tasks'" [attr.aria-label]="ui.try">
        <app-icon name="list" /> <span class="wide">{{ ui.try }}</span> <b aria-live="polite">{{ guide.count(demo().id) }}/3</b>
      </button>
      <app-lang-switch />
      <button type="button" class="item cta" (click)="ask()">{{ ui.want }}</button>
    </nav>
    <app-request-dialog [demo]="demo()" [open]="asking()" (closed)="asking.set(false)" />
  `,
  styles: `
    :host { position: fixed; z-index: 50; left: 50%; bottom: max(.75rem, env(safe-area-inset-bottom)); transform: translateX(-50%);
      width: max-content; max-width: calc(100% - 1rem); display: grid; gap: .5rem; justify-items: center;
      font: 500 .875rem/1.4 'Libre Franklin', sans-serif; color: #15181a; }
    .bar { display: flex; align-items: center; gap: .2rem; padding: .3rem; background: #15181a; color: #fff; border-radius: .9rem; box-shadow: 0 12px 32px #0006, 0 0 0 1px #fff3; }
    .item { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.5rem; padding: 0 .7rem; border: 0; border-radius: .65rem;
      background: none; color: inherit; font: inherit; text-decoration: none; cursor: pointer; white-space: nowrap; }
    .item:hover { background: #ffffff1a; }
    .cta, .cta:hover { background: #fff; color: #15181a; font-weight: 800; }
    .card { position: relative; width: min(24rem, calc(100vw - 1rem)); max-height: min(60vh, 28rem); overflow: auto; padding: 1.1rem 1.25rem;
      background: #fff; border: 1px solid #c9cfcd; border-top: .35rem solid #0f6e66; border-radius: .9rem; box-shadow: 0 18px 44px #0005; animation: rise .45s cubic-bezier(.2, .9, .3, 1.2); }
    @keyframes rise { from { opacity: 0; translate: 0 2rem; } }
    .x { position: absolute; top: .4rem; right: .4rem; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border: 0; background: none; color: inherit; }
    .tag { margin: 0 2rem .3rem 0; color: #0f6e66; font-size: .75rem; font-weight: 600; }
    h2 { margin: 0 2rem .5rem 0; font-size: 1.15rem; font-weight: 800; }
    .card p:not(.tag):not(.note) { margin: 0 0 .8rem; }
    .main { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.6rem; padding: 0 1rem; border: 0; border-radius: .5rem; background: #0f6e66; color: #fff; font: 600 .9rem 'Libre Franklin', sans-serif; }
    ol { list-style: none; margin: 0; padding: 0; display: grid; gap: .5rem; }
    li { display: flex; gap: .65rem; align-items: center; }
    .mark { display: grid; place-items: center; width: 1.7rem; height: 1.7rem; flex: none; border: 1.5px solid #c9cfcd; border-radius: 50%; font-size: .75rem; transition: background-color .3s; }
    .done .mark { background: #0f6e66; border-color: #0f6e66; color: #fff; animation: pop .4s ease; }
    @keyframes pop { 50% { scale: 1.25; } }
    .done span:nth-child(2) { color: #6b7371; text-decoration: line-through; }
    .note { margin: .9rem 0 0; font-size: .75rem; color: #6b7371; }
    @media (max-width: 640px) {
      .wide { display: none; }
      .item { padding: 0 .55rem; }
      .teaser p:not(.tag) { display: none; }
    }
  `
})
export class DemoBar {
  readonly id = input.required<DemoId>();

  protected readonly guide = inject(GuideService);
  private readonly lang = inject(LangService);

  protected readonly demo = computed(() => DEMOS.find(d => d.id === this.id())!);
  protected readonly info = computed(() => this.demo()[this.lang.lang()]);
  protected readonly card = signal<Card>('none');
  protected readonly asking = signal(false);

  protected readonly t = texts(
    { all: 'Demos', try: 'Pruébalo', want: 'Quiero algo así', done: 'hecho', barLabel: 'Controles de la demo', close: 'Cerrar',
      tag: 'Esto es una demo', teaser: 'Mira lo que ofrece esta demo', see: 'Ver qué puedo probar', three: 'Tres cosas que puedes probar',
      all3: '¡Lo has probado todo!', all3Text: 'Si te encaja para tu negocio, prepara tu petición en un minuto.',
      fake: 'Es una demostración: no se envía ni se guarda ningún dato.' },
    { all: 'Demos', try: 'Try it', want: 'I want this', done: 'done', barLabel: 'Demo controls', close: 'Close',
      tag: 'This is a demo', teaser: 'See what this demo offers', see: 'What can I try?', three: 'Three things to try',
      all3: 'You have tried everything!', all3Text: 'If it suits your business, prepare your request in a minute.',
      fake: 'This is a demo: nothing is sent or stored.' }
  );

  constructor() {
    // Al entrar en una demo por primera vez se presenta lo que ofrece.
    effect(onCleanup => {
      const id = this.id();
      untracked(() => {
        this.card.set('none');
        this.asking.set(false);
        if (this.guide.seen(id)) return;
        const timer = setTimeout(() => {
          this.guide.markSeen(id);
          if (this.card() === 'none') this.card.set('teaser');
        }, 900);
        onCleanup(() => clearTimeout(timer));
      });
    });

    // Aviso al completar la tercera prueba (no al volver a una demo ya completada).
    let previous: { id: DemoId; count: number } | undefined;
    effect(() => {
      const id = this.id();
      const count = this.guide.count(id);
      if (previous?.id === id && previous.count < 3 && count === 3) this.card.set('complete');
      previous = { id, count };
    });
  }

  protected ask(): void {
    this.card.set('none');
    this.asking.set(true);
  }
}
