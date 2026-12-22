import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { texts } from '../../core/lang';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main>
      <p class="code">404</p>
      <h1>{{ t().title }}</h1>
      <p>{{ t().text }}</p>
      <a class="btn" routerLink="/">{{ t().back }}</a>
    </main>
  `,
  styles: `
    :host { --accent: #0f6e66; --on-accent: #fff; --radius: .5rem; display: grid; place-items: center; min-height: 100vh; padding: 2rem; text-align: center; background: #f4f5f4; color: #15181a; }
    .code { font-size: 6rem; font-weight: 800; line-height: 1; margin: 0; color: #0f6e66; }
  `
})
export class NotFound {
  protected readonly t = texts(
    { title: 'Aquí no hay nada', text: 'La página que buscas no existe o ha cambiado de sitio.', back: 'Ver las demos' },
    { title: 'Nothing here', text: 'The page you are looking for does not exist or has moved.', back: 'See the demos' }
  );
}
