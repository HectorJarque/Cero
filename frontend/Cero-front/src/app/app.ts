import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { DEMOS } from './core/demos';
import { LangService } from './core/lang';
import { DemoBar } from './shared/demo-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DemoBar],
  template: `
    @if (loading()) { <div class="loading" role="progressbar" aria-label="Cargando · Loading"><i></i></div> }
    <router-outlet />
    @if (demo(); as current) {
      <app-demo-bar [id]="current.id" />
    }
  `,
  styles: `
    .loading { position: fixed; inset: 0 0 auto; z-index: 100; height: 3px; overflow: hidden; background: #0f6e6633; }
    .loading i { display: block; width: 40%; height: 100%; background: #14a396; animation: load .9s ease-in-out infinite; }
    @keyframes load { from { translate: -100% 0; } to { translate: 260% 0; } }
  `
})
export class App {
  private readonly router = inject(Router);
  private readonly lang = inject(LangService);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects)
    ),
    { initialValue: '' }
  );

  protected readonly loading = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationStart || e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError),
      map(e => e instanceof NavigationStart)
    ),
    { initialValue: true }
  );

  protected readonly demo = computed(() => {
    const path = this.url().split(/[?#]/)[0].replace(/^\/|\/$/g, '');
    return DEMOS.find(d => d.id === path);
  });

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);

    effect(() => {
      const lang = this.lang.lang();
      const demo = this.demo();
      title.setTitle(
        demo
          ? `${demo.brand} · ${demo[lang].kind} (demo) | Kallik`
          : lang === 'es' ? 'Ejemplos de páginas web para tu negocio | Kallik' : 'Website examples for your business | Kallik'
      );
      meta.updateTag({
        name: 'description',
        content: demo
          ? demo[lang].summary
          : lang === 'es'
            ? 'Ocho demos que puedes probar para decidir qué tipo de web necesita tu negocio. Hechas en Valencia por Kallik.'
            : 'Eight demos you can try to decide what kind of website your business needs. Made in Valencia by Kallik.'
      });
    });
  }
}
