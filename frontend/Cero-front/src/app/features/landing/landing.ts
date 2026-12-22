import { pending } from '../../shared/pending';
import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, money, texts } from '../../core/lang';
import { DialogDirective } from '../../shared/dialog';
import { Icon } from '../../shared/icon';
import { addDays } from '../reservas/availability';

/** La próxima edición es el primer sábado a tres semanas vista: la demo nunca caduca. */
function nextEdition(today: Date): Date {
  const earliest = addDays(today, 21);
  return addDays(earliest, (6 - earliest.getDay() + 7) % 7);
}

@Component({
  selector: 'app-landing',
  imports: [Reveal, DialogDirective, Icon],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class Landing {
  private readonly guide = inject(GuideService);
  protected readonly sending = pending();
  private readonly lang = inject(LangService);
  private readonly today = new Date();
  private readonly edition = nextEdition(this.today);

  protected readonly daysLeft = Math.round(
    (this.edition.getTime() - addDays(this.today, 0).getTime()) / 86_400_000
  );
  protected readonly editionDate = computed(() => {
    const locale = this.lang.lang() === 'es' ? 'es-ES' : 'en-GB';
    const format = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' });
    return format.formatRange(this.edition, addDays(this.edition, 1));
  });
  protected readonly price = computed(() => money(145, this.lang.lang()));
  protected readonly spots = signal(4);
  protected readonly day = signal(0);
  protected readonly formOpen = signal(false);
  protected readonly booked = signal('');
  protected readonly year = this.today.getFullYear();

  protected readonly t = texts(
    {
      cta: 'Reservar plaza', title1: 'Sal a la', title2: 'calle.', sub: 'Taller de fotografía callejera en Valencia. Un fin de semana para perder el miedo y volver con fotos que cuenten algo.',
      left: 'plazas libres de 12', soldOut: 'Edición completa', days: 'días para empezar',
      learnTitle: 'No va de apretar un botón',
      learn: [['Mirar', 'Fijarte en la luz, los gestos y los momentos que duran un segundo.'], ['Disparar', 'Diafragma, velocidad e ISO sin fórmulas, probados en la calle.'], ['Elegir', 'Editar tu serie y quedarte solo con lo que funciona.']],
      programme: 'El programa', dayNames: ['Sábado', 'Domingo'],
      sessions: [
        [['10:00', 'Exposición y composición', 'Lo justo de teoría, con fotos hechas en Valencia.'], ['17:00', 'Mercado Central y El Carmen', 'Primera salida: luz, texturas y escenas cotidianas.']],
        [['10:00', 'Revisión en grupo', 'Vemos las fotos del sábado, con comentarios directos.'], ['18:00', 'Jardín del Turia al atardecer', 'Segunda salida: luz baja y tu serie final.']]
      ],
      teacher: 'Te acompaña Toni Ferrando', bio: 'Fotógrafo desde hace quince años. Da talleres desde 2019 y corrige en la calle, en el momento, no en una charla al final.',
      quotes: [['Llevaba la cámara dos años en el armario. No he dejado de salir desde entonces.', 'Elena R.'], ['Grupo pequeño de verdad: vio mis fotos una a una.', 'Sofía A.']],
      priceTitle: 'Una edición, un fin de semana', includes: ['Cuatro sesiones', 'Máximo 12 personas', 'Material en PDF', 'Revisión de tu serie una semana después'], once: 'pago único',
      faqTitle: 'Antes de apuntarte',
      faq: [['¿Necesito una cámara profesional?', 'No. Vale una réflex o sin espejo básica, o un móvil con control manual.'], ['¿Y si llueve?', 'Buscamos porches, mercados y escaparates. La lluvia da buenas fotos.'], ['¿Puedo cancelar?', 'Sí, hasta una semana antes se devuelve el importe completo.']],
      formTitle: 'Tu plaza', name: 'Nombre', email: 'Correo', level: 'Tu nivel', levels: ['Empiezo de cero', 'Me defiendo', 'Quiero afinar'],
      send: 'Reservar (simulado)', ok: 'Plaza reservada', okText: 'te esperamos el', close: 'Cerrar', fictional: 'Taller ficticio creado para esta demo.'
    },
    {
      cta: 'Book a seat', title1: 'Hit the', title2: 'street.', sub: 'Street photography workshop in Valencia. One weekend to lose the fear and come back with photos that say something.',
      left: 'seats left out of 12', soldOut: 'Sold out', days: 'days to go',
      learnTitle: 'It’s not about pressing a button',
      learn: [['See', 'Notice light, gestures and moments that last a second.'], ['Shoot', 'Aperture, shutter and ISO without formulas, tested outdoors.'], ['Choose', 'Edit your series and keep only what works.']],
      programme: 'The programme', dayNames: ['Saturday', 'Sunday'],
      sessions: [
        [['10:00', 'Exposure and composition', 'Just enough theory, with photos taken in Valencia.'], ['17:00', 'Central Market and El Carmen', 'First walk: light, textures and daily scenes.']],
        [['10:00', 'Group review', 'We look at Saturday’s photos, with straight feedback.'], ['18:00', 'Turia gardens at dusk', 'Second walk: low light and your final series.']]
      ],
      teacher: 'Your guide: Toni Ferrando', bio: 'A photographer for fifteen years. Teaching since 2019, he corrects you on the street, in the moment, not in a talk at the end.',
      quotes: [['My camera sat in a drawer for two years. I haven’t stopped going out since.', 'Elena R.'], ['A really small group: he looked at my photos one by one.', 'Sofía A.']],
      priceTitle: 'One edition, one weekend', includes: ['Four sessions', '12 people maximum', 'PDF handouts', 'Review of your series a week later'], once: 'one-off payment',
      faqTitle: 'Before you sign up',
      faq: [['Do I need a professional camera?', 'No. A basic DSLR or mirrorless works, or a phone with manual controls.'], ['What if it rains?', 'We use arcades, markets and shop windows. Rain makes good pictures.'], ['Can I cancel?', 'Yes, up to a week before you get a full refund.']],
      formTitle: 'Your seat', name: 'Name', email: 'Email', level: 'Your level', levels: ['Starting from zero', 'I get by', 'Fine-tuning'],
      send: 'Book (simulated)', ok: 'Seat booked', okText: 'see you on', close: 'Close', fictional: 'Fictional workshop made for this demo.'
    }
  );

  protected setDay(index: number): void {
    this.day.set(index);
    if (index === 1) this.guide.done('landing', 0);
  }

  protected faqToggled(event: Event): void {
    if ((event.target as HTMLDetailsElement).open) this.guide.done('landing', 1);
  }

  protected openForm(): void {
    this.booked.set('');
    this.formOpen.set(true);
  }

  protected book(event: Event): void {
    event.preventDefault();
    const name = String(new FormData(event.target as HTMLFormElement).get('name') ?? '').trim();
    if (!name || this.spots() === 0) return;
    this.sending.run(() => {
      this.spots.update(n => n - 1);
      this.booked.set(name);
      this.guide.done('landing', 2);
    });
  }
}
