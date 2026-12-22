import { pending } from '../../shared/pending';
import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, money, texts } from '../../core/lang';
import { DINNER, LUNCH, addDays, isClosed, isoLocal, nextOpenDay, parseIso, slotsFor } from './availability';

interface Booking {
  code: string;
  name: string;
  date: string;
  time: string;
  guests: number;
}

@Component({
  selector: 'app-reservas',
  imports: [Reveal],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css'
})
export class Reservas {
  private readonly guide = inject(GuideService);
  protected readonly sending = pending();
  protected readonly lang = inject(LangService);

  private readonly today = new Date();
  protected readonly min = isoLocal(this.today);
  protected readonly max = isoLocal(addDays(this.today, 60));

  protected readonly date = signal(nextOpenDay(addDays(this.today, 1)));
  protected readonly guests = signal(2);
  protected readonly time = signal<string | null>(null);
  protected readonly booking = signal<Booking | null>(null);
  protected readonly cancelled = signal(false);

  protected readonly closed = computed(() => isClosed(this.date()));
  protected readonly validDate = computed(() => !!parseIso(this.date()) && this.date() >= this.min && this.date() <= this.max);
  protected readonly lunch = computed(() => (this.validDate() ? slotsFor(this.date(), LUNCH, this.guests(), new Date()) : []));
  protected readonly dinner = computed(() => (this.validDate() ? slotsFor(this.date(), DINNER, this.guests(), new Date()) : []));
  protected readonly guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  protected readonly year = this.today.getFullYear();

  protected readonly t = texts(
    {
      nav: { book: 'Reservar', menu: 'La carta', visit: 'Dónde estamos' },
      since: 'Arroces a leña junto al Turia desde 1996',
      title: 'El domingo se come arroz. Aquí, cualquier día.',
      lead: 'Cocina valenciana de mercado. La carta cambia según lo que traiga la huerta esa semana.',
      bookTitle: 'Reserva tu mesa', date: 'Día', guests: 'Personas', lunch: 'Comida', dinner: 'Cena',
      full: 'Completo', last: 'Última mesa', free: 'mesas', closed: 'Los lunes descansamos. Elige otro día.',
      badDate: 'Elige una fecha entre hoy y los próximos 60 días.', none: 'No quedan horas libres ese día. Prueba con otro.',
      pick: 'Elige una hora libre para seguir.', name: 'Nombre', phone: 'Teléfono', notes: 'Alergias o peticiones (opcional)',
      confirm: 'Confirmar reserva', done: 'Mesa reservada', at: 'a las', people: 'personas', person: 'persona',
      code: 'Localizador', cancel: 'Cancelar reserva', again: 'Hacer otra reserva', cancelled: 'Reserva cancelada. La mesa vuelve a estar libre.',
      menuTitle: 'Lo que no puede faltar',
      dishes: [
        { name: 'Arroz del senyoret', text: 'Sepia, gambas y almejas, todo pelado. Mínimo dos personas.', price: 18.5 },
        { name: 'All i pebre de anguila', text: 'La receta de la Albufera, con ajo, pimentón y patata.', price: 21 },
        { name: 'Esgarraet', text: 'Pimiento asado, bacalao desmigado y buen aceite.', price: 9.5 },
        { name: 'Tarta de boniato', text: 'Se hornea cada mañana con la receta de la madre de Vicent.', price: 6 }
      ],
      quote: '«El all i pebre me recordó al que hacía mi abuela en la Albufera».', quoteBy: 'David R.',
      visit: 'A pie de río', address: 'Paseo de la Pechina, 22 · Valencia',
      hours: [['Martes a domingo', '13:00–16:00 y 20:00–23:30'], ['Lunes', 'Cerrado']],
      fictional: 'Restaurante ficticio creado para esta demo.'
    },
    {
      nav: { book: 'Book', menu: 'Menu', visit: 'Find us' },
      since: 'Wood-fired rice by the Turia since 1996',
      title: 'Sunday means rice. Here, any day does.',
      lead: 'Valencian market cooking. The menu changes with whatever the fields bring that week.',
      bookTitle: 'Book your table', date: 'Day', guests: 'Guests', lunch: 'Lunch', dinner: 'Dinner',
      full: 'Full', last: 'Last table', free: 'tables', closed: 'We are closed on Mondays. Pick another day.',
      badDate: 'Pick a date between today and the next 60 days.', none: 'No free times that day. Try another one.',
      pick: 'Pick a free time to continue.', name: 'Name', phone: 'Phone', notes: 'Allergies or requests (optional)',
      confirm: 'Confirm booking', done: 'Table booked', at: 'at', people: 'guests', person: 'guest',
      code: 'Reference', cancel: 'Cancel booking', again: 'Make another booking', cancelled: 'Booking cancelled. The table is free again.',
      menuTitle: 'The dishes not to miss',
      dishes: [
        { name: 'Arroz del senyoret', text: 'Cuttlefish, prawns and clams, all peeled. Two people minimum.', price: 18.5 },
        { name: 'Eel all i pebre', text: 'The Albufera classic with garlic, paprika and potato.', price: 21 },
        { name: 'Esgarraet', text: 'Roasted pepper, flaked salt cod and good olive oil.', price: 9.5 },
        { name: 'Sweet potato tart', text: 'Baked every morning from Vicent’s mother’s recipe.', price: 6 }
      ],
      quote: '“The all i pebre tasted like my grandmother’s by the Albufera.”', quoteBy: 'David R.',
      visit: 'Right by the river', address: 'Paseo de la Pechina, 22 · Valencia',
      hours: [['Tuesday to Sunday', '13:00–16:00 and 20:00–23:30'], ['Monday', 'Closed']],
      fictional: 'Fictional restaurant made for this demo.'
    }
  );

  protected price(value: number): string {
    return money(value, this.lang.lang());
  }

  protected longDate(iso: string): string {
    const date = parseIso(iso);
    return date
      ? date.toLocaleDateString(this.lang.lang() === 'es' ? 'es-ES' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
      : '';
  }

  protected setDate(value: string): void {
    this.date.set(value);
    this.time.set(null);
  }

  protected setGuests(value: string): void {
    this.guests.set(Number(value));
    this.time.set(null);
  }

  protected pick(time: string): void {
    this.time.set(time);
    this.cancelled.set(false);
    this.guide.done('reservas', 0);
  }

  protected confirm(event: Event): void {
    event.preventDefault();
    const time = this.time();
    const name = String(new FormData(event.target as HTMLFormElement).get('name') ?? '').trim();
    if (!time || !name) return;
    const code = `BV-${this.date().slice(5).replace('-', '')}${time.replace(':', '')}`;
    const booking = { code, name, date: this.date(), time, guests: this.guests() };
    this.sending.run(() => {
      this.booking.set(booking);
      this.guide.done('reservas', 1);
    });
  }

  protected cancel(): void {
    this.reset();
    this.cancelled.set(true);
    this.guide.done('reservas', 2);
  }

  protected reset(): void {
    this.booking.set(null);
    this.time.set(null);
    this.cancelled.set(false);
  }
}
