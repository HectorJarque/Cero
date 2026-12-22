import { pending } from '../../shared/pending';
import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, texts } from '../../core/lang';
import { DialogDirective } from '../../shared/dialog';
import { Icon } from '../../shared/icon';

type Sector = 'food' | 'people' | 'spaces';

interface Photo {
  src: string;
  sector: Sector;
  es: [title: string, story: string];
  en: [title: string, story: string];
}

const PHOTOS: Photo[] = [
  { src: '/img/portfolio/restaurante.jpg', sector: 'food',
    es: ['Mesa para compartir', 'Carta nueva de un restaurante: luz natural y manos en la escena.'], en: ['A table to share', 'A restaurant’s new menu: natural light and hands in frame.'] },
  { src: '/img/portfolio/peluqueria.jpg', sector: 'spaces',
    es: ['La barbería de siempre', 'Un local con historia, contado sin retocar lo que lo hace especial.'], en: ['The old barbershop', 'A place with history, without retouching what makes it special.'] },
  { src: '/img/portfolio/clinica.jpg', sector: 'people',
    es: ['La consulta', 'Retratos de equipo para una clínica que quería parecer lo que es: cercana.'], en: ['The consultation', 'Team portraits for a clinic that wanted to look like it is: close.'] },
  { src: '/img/blog/arroz-al-horno.jpg', sector: 'people',
    es: ['Tres generaciones', 'Reportaje en la cocina de una familia que vende conservas.'], en: ['Three generations', 'A story shot in the kitchen of a family that sells preserves.'] },
  { src: '/img/portfolio/gimnasio.jpg', sector: 'spaces',
    es: ['Antes de abrir', 'La sala de un gimnasio a primera hora, para su web y sus redes.'], en: ['Before opening', 'A gym floor early in the morning, for its website and socials.'] },
  { src: '/img/blog/paella.jpg', sector: 'food',
    es: ['Domingo', 'Fotografía cenital para una arrocería.'], en: ['Sunday', 'Top-down photography for a rice restaurant.'] },
  { src: '/img/portfolio/inmobiliaria.jpg', sector: 'spaces',
    es: ['Llaves en mano', 'Bodegón para la campaña de una inmobiliaria de barrio.'], en: ['Keys in hand', 'Still life for a neighbourhood estate agency campaign.'] },
  { src: '/img/blog/mercado-colon.jpg', sector: 'spaces',
    es: ['Modernismo', 'El Mercado de Colón a media mañana.'], en: ['Art nouveau', 'Mercado de Colón mid-morning.'] }
];

@Component({
  selector: 'app-portfolio',
  imports: [Reveal, DialogDirective, Icon],
  host: {
    '(document:keydown.arrowright)': 'move(1)',
    '(document:keydown.arrowleft)': 'move(-1)'
  },
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  private readonly guide = inject(GuideService);
  protected readonly sending = pending();
  protected readonly lang = inject(LangService);

  protected readonly sectors = ['all', 'food', 'people', 'spaces'] as const;
  protected readonly sector = signal<Sector | 'all'>('all');
  protected readonly photos = computed(() => PHOTOS.filter(p => this.sector() === 'all' || p.sector === this.sector()));
  protected readonly index = signal<number | null>(null);
  protected readonly current = computed(() => {
    const i = this.index();
    return i === null ? null : this.photos()[i];
  });
  protected readonly sent = signal(false);
  protected readonly year = new Date().getFullYear();

  protected readonly t = texts(
    {
      nav: { work: 'Trabajo', about: 'Sobre mí', contact: 'Presupuesto' },
      role: 'Fotógrafa para negocios con algo que contar · Valencia',
      title: 'Fotografío sitios donde trabaja gente.',
      sectors: { all: 'Todo', food: 'Gastronomía', people: 'Personas', spaces: 'Espacios' },
      view: 'Ampliar', prev: 'Anterior', next: 'Siguiente', close: 'Cerrar',
      aboutTitle: 'Sin poses raras', about: 'Trabajo en tu local, con tu gente y tu luz. Vuelves a tener fotos que se parecen a tu negocio, listas para la web, la carta y las redes.',
      packs: [['Sesión corta', '2 horas · 25 fotos editadas', 'desde 180 €'], ['Media jornada', '4 horas · 60 fotos editadas', 'desde 320 €'], ['Reportaje', 'Un día completo · 120 fotos', 'desde 590 €']],
      contactTitle: '¿Fotografiamos lo tuyo?', name: 'Nombre', email: 'Correo', pack: 'Qué necesitas', message: 'Cuéntame tu negocio',
      send: 'Pedir presupuesto (simulado)', ok: 'Recibido. En una web real, este mensaje llegaría al correo de Nora.', again: 'Enviar otro',
      fictional: 'Profesional ficticia creada para esta demo.'
    },
    {
      nav: { work: 'Work', about: 'About', contact: 'Quote' },
      role: 'Photographer for businesses with something to say · Valencia',
      title: 'I photograph places where people work.',
      sectors: { all: 'All', food: 'Food', people: 'People', spaces: 'Spaces' },
      view: 'Enlarge', prev: 'Previous', next: 'Next', close: 'Close',
      aboutTitle: 'No awkward poses', about: 'I work at your place, with your people and your light. You get photos that look like your business, ready for web, menu and socials.',
      packs: [['Short session', '2 hours · 25 edited photos', 'from €180'], ['Half day', '4 hours · 60 edited photos', 'from €320'], ['Full story', 'A whole day · 120 photos', 'from €590']],
      contactTitle: 'Shall we photograph yours?', name: 'Name', email: 'Email', pack: 'What you need', message: 'Tell me about your business',
      send: 'Ask for a quote (simulated)', ok: 'Got it. On a real site this message would reach Nora’s inbox.', again: 'Send another',
      fictional: 'Fictional professional made for this demo.'
    }
  );

  protected filter(sector: Sector | 'all'): void {
    this.index.set(null);
    this.sector.set(sector);
    if (sector !== 'all') this.guide.done('portfolio', 0);
  }

  protected move(step: number): void {
    const i = this.index();
    if (i === null) return;
    const total = this.photos().length;
    this.index.set((i + step + total) % total);
    this.guide.done('portfolio', 1);
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.sending.run(() => {
      this.sent.set(true);
      this.guide.done('portfolio', 2);
    });
  }
}
