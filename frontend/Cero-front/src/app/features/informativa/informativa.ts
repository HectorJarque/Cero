import { pending } from '../../shared/pending';
import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, plain, texts } from '../../core/lang';
import { Icon } from '../../shared/icon';

type Kind = 'guide' | 'report' | 'school';

interface Resource {
  id: string;
  kind: Kind;
  es: [title: string, text: string];
  en: [title: string, text: string];
}

const RESOURCES: Resource[] = [
  { id: 'ave-herida', kind: 'guide', es: ['Qué hacer si encuentras un ave herida', 'Cómo recogerla sin hacerle daño y a quién avisar.'], en: ['What to do with an injured bird', 'How to pick it up safely and who to call.'] },
  { id: 'huerto-calor', kind: 'guide', es: ['El huerto en plena ola de calor', 'Riego, acolchado y sombra con lo que tengas en casa.'], en: ['Your vegetable patch in a heatwave', 'Watering, mulch and shade with what you have.'] },
  { id: 'informe-anual', kind: 'report', es: ['Informe anual de la huerta', 'Temperaturas, lluvias y censo de especies de la comarca.'], en: ['Annual report on the farmland', 'Temperatures, rainfall and species count for the district.'] },
  { id: 'censo-aves', kind: 'report', es: ['Censo de aves del río', 'Especies observadas por el voluntariado durante el año.'], en: ['River bird census', 'Species recorded by volunteers over the year.'] },
  { id: 'fichas-aula', kind: 'school', es: ['Fichas para el aula: el agua', 'Actividades para primaria sobre el ciclo del agua.'], en: ['Classroom sheets: water', 'Primary school activities on the water cycle.'] },
  { id: 'juego-huerta', kind: 'school', es: ['Juego: detectives de la huerta', 'Una salida guiada para identificar plantas e insectos.'], en: ['Game: farmland detectives', 'A guided walk to identify plants and insects.'] }
];

@Component({
  selector: 'app-informativa',
  imports: [Reveal, Icon],
  host: { '[class.big]': 'big()' },
  templateUrl: './informativa.html',
  styleUrl: './informativa.css'
})
export class Informativa {
  private readonly guide = inject(GuideService);
  protected readonly sending = pending();
  protected readonly lang = inject(LangService);

  protected readonly big = signal(false);
  protected readonly query = signal('');
  protected readonly kind = signal<Kind | 'all'>('all');
  protected readonly kinds = ['all', 'guide', 'report', 'school'] as const;
  protected readonly sent = signal(false);
  protected readonly year = new Date().getFullYear();

  protected readonly results = computed(() => {
    const term = plain(this.query());
    const lang = this.lang.lang();
    return RESOURCES.filter(r => (this.kind() === 'all' || r.kind === this.kind()) && plain(r[lang].join(' ')).includes(term));
  });

  protected readonly t = texts(
    {
      bigger: 'Texto grande', normal: 'Texto normal', nav: { about: 'Quiénes somos', res: 'Recursos', faq: 'Preguntas', contact: 'Contacto' },
      title: 'Información ambiental clara, para cualquiera.', lead: 'Desde 2013 recogemos y compartimos datos sobre la huerta y el río. Gratis, sin cuotas y sin letra pequeña.',
      find: 'Buscar un recurso',
      stats: [['13', 'años de actividad'], ['47', 'informes publicados'], ['30', 'centros educativos colaboradores']],
      aboutTitle: 'Quiénes somos', about: ['Empezamos como reuniones de vecinos de Quart de Poblet preocupados por el estado de la huerta. Con el tiempo se convirtieron en una fundación.', 'La idea sigue siendo la misma: no vendemos nada. Ponemos a disposición de quien los necesite los datos y materiales que generamos.'],
      resTitle: 'Recursos para descargar', kinds: { all: 'Todos', guide: 'Guías', report: 'Informes', school: 'Para el aula' },
      search: 'Buscar por tema, por ejemplo «aves»', download: 'Descargar', count: 'resultados', none: 'No hay recursos con esa búsqueda.',
      fileNote: 'Documento de ejemplo generado por la demo.',
      faqTitle: 'Preguntas frecuentes',
      faq: [['¿Puedo usar vuestros informes en un trabajo escolar?', 'Sí. La información es de acceso libre, solo pedimos que cites la fuente.'], ['¿Hace falta ser socio?', 'No hay cuotas ni socios. Escríbenos y te enviamos el material.'], ['¿Cada cuánto actualizáis los datos?', 'Los informes anuales salen en enero; las fichas, cuando detectamos cambios.']],
      contactTitle: 'Escríbenos', hours: 'Lunes a viernes, de 9:00 a 14:00', address: 'Calle del Bosque, 14 · Quart de Poblet (Valencia)',
      name: 'Nombre', email: 'Correo', message: 'Tu consulta', send: 'Enviar (simulado)', ok: 'Gracias. En una web real, te responderíamos en dos días laborables.',
      fictional: 'Fundación ficticia creada para esta demo.'
    },
    {
      bigger: 'Large text', normal: 'Normal text', nav: { about: 'About us', res: 'Resources', faq: 'Questions', contact: 'Contact' },
      title: 'Clear environmental information, for everyone.', lead: 'Since 2013 we have gathered and shared data on the farmland and the river. Free, no fees, no small print.',
      find: 'Find a resource',
      stats: [['13', 'years of work'], ['47', 'reports published'], ['30', 'partner schools']],
      aboutTitle: 'About us', about: ['We started as meetings of neighbours in Quart de Poblet worried about the state of the farmland. Over time they became a foundation.', 'The idea has not changed: we sell nothing. We make the data and materials we produce available to anyone who needs them.'],
      resTitle: 'Downloadable resources', kinds: { all: 'All', guide: 'Guides', report: 'Reports', school: 'For class' },
      search: 'Search by topic, e.g. “bird”', download: 'Download', count: 'results', none: 'No resources match that search.',
      fileNote: 'Sample document generated by the demo.',
      faqTitle: 'Frequent questions',
      faq: [['Can I use your reports for school work?', 'Yes. The information is free to use, just cite the source.'], ['Do I need to be a member?', 'There are no fees or memberships. Write to us and we’ll send the material.'], ['How often is data updated?', 'Annual reports come out in January; fact sheets whenever we spot changes.']],
      contactTitle: 'Write to us', hours: 'Monday to Friday, 9:00 to 14:00', address: 'Calle del Bosque, 14 · Quart de Poblet (Valencia)',
      name: 'Name', email: 'Email', message: 'Your question', send: 'Send (simulated)', ok: 'Thank you. On a real site we would reply within two working days.',
      fictional: 'Fictional foundation made for this demo.'
    }
  );

  protected toggleSize(): void {
    this.big.update(v => !v);
    this.guide.done('informativa', 0);
  }

  protected download(resource: Resource): void {
    const [title, text] = resource[this.lang.lang()];
    const url = URL.createObjectURL(new Blob([`${title}\n\n${text}\n\n${this.t().fileNote}\n`], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resource.id}.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.guide.done('informativa', 1);
  }

  protected faqToggled(event: Event): void {
    if ((event.target as HTMLDetailsElement).open) this.guide.done('informativa', 2);
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.sending.run(() => this.sent.set(true));
  }
}
