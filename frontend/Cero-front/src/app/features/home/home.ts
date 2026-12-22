import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_URL, DEMOS, GITHUB_URL, Goal, LINKEDIN_URL, REAL_PROJECT_URL } from '../../core/demos';
import { GuideService } from '../../core/guide';
import { LangService, texts } from '../../core/lang';
import { ThemeService } from '../../core/theme';
import { Icon } from '../../shared/icon';
import { LangSwitch } from '../../shared/lang-switch';
import { Reveal } from '../../shared/reveal';

const COVERS: Record<string, string> = {
  reservas: '/img/blog/paella.jpg',
  ecommerce: '/img/ecommerce/jarra-agua.jpg',
  landing: '/img/blog/mascleta.jpg',
  portfolio: '/img/portfolio/peluqueria.jpg',
  informativa: '/img/blog/huerto-julio.jpg',
  blog: '/img/blog/arroz-al-horno.jpg'
};

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, LangSwitch, Reveal],
  host: { '[class.dark]': 'theme.dark()' },
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  protected readonly lang = inject(LangService);
  protected readonly theme = inject(ThemeService);
  protected readonly guide = inject(GuideService);
  protected readonly covers = COVERS;
  protected readonly links = { real: REAL_PROJECT_URL, contact: CONTACT_URL, github: GITHUB_URL, linkedin: LINKEDIN_URL };
  protected readonly year = new Date().getFullYear();

  protected readonly goal = signal<Goal | 'all'>('all');
  protected readonly goals = ['all', 'found', 'sell', 'book', 'manage'] as const;
  protected readonly demos = computed(() =>
    DEMOS.filter(d => this.goal() === 'all' || d.goals.includes(this.goal() as Goal))
  );

  protected readonly t = texts(
    {
      skip: 'Saltar a las demos', badge: 'Demos', contact: 'Contacto', theme: 'Cambiar entre modo claro y oscuro',
      title: 'Demos de páginas web', sub: 'Prueba tu próxima web antes de encargarla.',
      lead: 'Ocho webs de negocios inventados que funcionan de verdad. Reserva una mesa, llena un carrito y quédate con la que se parezca a lo que necesitas.',
      see: 'Ver las demos',
      filterLabel: '¿Qué quieres que haga tu web?',
      goals: { all: 'Verlo todo', found: 'Que me encuentren', sell: 'Vender', book: 'Recibir reservas', manage: 'Gestionar mi negocio' },
      demo: 'Demo', open: 'Probar', tried: 'probadas',
      howTitle: 'Cómo pasamos de una demo a tu web',
      how: [
        { title: 'Eliges lo que te encaja', text: 'Puede ser una demo entera o trozos de varias: el carrito de una y las reservas de otra.' },
        { title: 'Lo adaptamos a tu negocio', text: 'Tu marca, tus fotos, tus textos y tus idiomas. Nada sale tal cual lo ves aquí.' },
        { title: 'Lo pruebas antes de publicar', text: 'Te enseño el resultado, ajustamos lo que haga falta y entonces sale.' }
      ],
      realTag: 'Esto no es una demo',
      realTitle: 'Mi portfolio',
      realText: 'La información para decidir: cómo trabajo, qué incluye cada tipo de web y el formulario para contactar conmigo.',
      realCta: 'Ir al portfolio',
      endTitle: '¿Ya sabes cuál te gusta?', endText: 'Dentro de cada demo, «Quiero algo así» te prepara el mensaje. Envíamelo desde el portfolio.'
    },
    {
      skip: 'Skip to the demos', badge: 'Demos', contact: 'Contact', theme: 'Toggle light and dark mode',
      title: 'Website demos', sub: 'Try your next website before you order it.',
      lead: 'Eight websites for made-up businesses that actually work. Book a table, fill a cart and keep the one closest to what you need.',
      see: 'See the demos',
      filterLabel: 'What should your website do?',
      goals: { all: 'Show all', found: 'Get found', sell: 'Sell', book: 'Take bookings', manage: 'Run my business' },
      demo: 'Demo', open: 'Try it', tried: 'tried',
      howTitle: 'From a demo to your website',
      how: [
        { title: 'You pick what fits', text: 'A whole demo or parts of several: the cart from one and the bookings from another.' },
        { title: 'We make it yours', text: 'Your brand, photos, copy and languages. Nothing ships exactly as you see it here.' },
        { title: 'You test before it goes live', text: 'I show you the result, we adjust what’s needed and only then publish.' }
      ],
      realTag: 'This one is not a demo',
      realTitle: 'My portfolio',
      realText: 'What you need to decide: how I work, what each kind of site includes and the form to get in touch.',
      realCta: 'Go to the portfolio',
      endTitle: 'Found the one you like?', endText: 'Inside each demo, “I want this” writes the message for you. Send it from the portfolio.'
    }
  );
}
