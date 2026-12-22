import { pending } from '../../shared/pending';
import { Reveal } from '../../shared/reveal';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, money, texts } from '../../core/lang';
import { DialogDirective } from '../../shared/dialog';
import { Icon } from '../../shared/icon';

export function clock(seconds: number): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(Math.floor(seconds / 3600))}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`;
}

interface Entry {
  id: number;
  task: string;
  project: number;
  seconds: number;
}

@Component({
  selector: 'app-saas',
  imports: [Reveal, DialogDirective, Icon],
  templateUrl: './saas.html',
  styleUrl: './saas.css'
})
export class Saas {
  private readonly guide = inject(GuideService);
  private readonly lang = inject(LangService);
  protected readonly sending = pending();
  /** Precio por hora para calcular lo que hay que facturar. */
  protected readonly rate = signal(35);

  protected readonly clock = clock;
  protected readonly year = new Date().getFullYear();

  private startedAt = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  protected readonly running = signal(false);
  protected readonly elapsed = signal(0);
  protected readonly task = signal('');
  protected readonly project = signal(0);
  protected readonly entries = signal<Entry[]>([]);
  private readonly samples = [
    { id: -1, project: 0, seconds: 8048 },
    { id: -2, project: 1, seconds: 2912 }
  ];

  protected readonly rows = computed(() => {
    const samples = this.samples.map((s, i) => ({ ...s, task: this.t().samples[i] }));
    return [...this.entries(), ...samples];
  });
  protected readonly total = computed(() => this.rows().reduce((sum, r) => sum + r.seconds, this.elapsed()));
  protected readonly byProject = computed(() =>
    this.t().projects.map((name, i) => {
      const seconds = this.rows().filter(r => r.project === i).reduce((sum, r) => sum + r.seconds, 0)
        + (this.project() === i ? this.elapsed() : 0);
      return { name, seconds, amount: (seconds / 3600) * this.rate() };
    })
  );

  protected readonly billable = computed(() => this.byProject().reduce((sum, p) => sum + p.amount, 0));

  protected readonly yearly = signal(true);
  protected readonly team = signal(5);
  protected readonly perUser = computed(() => (this.yearly() ? 9 : 12));
  protected readonly monthly = computed(() => this.team() * this.perUser());
  protected readonly saving = computed(() => this.team() * (12 - 9) * 12);

  protected readonly signupOpen = signal(false);
  protected readonly account = signal('');

  protected readonly t = texts(
    {
      nav: { try: 'Probar', price: 'Precios', faq: 'Dudas' }, signup: 'Crear cuenta',
      title: 'Control de horas por proyecto', lead: 'Apunta el tiempo mientras trabajas y a final de mes sabrás qué facturar a cada cliente. Puedes usarlo aquí mismo, sin registrarte.',
      placeholder: '¿En qué estás trabajando?', taskLabel: 'Tarea', projectLabel: 'Proyecto', start: 'Empezar', stop: 'Parar', untitled: 'Sin título',
      today: 'Registro de hoy', duration: 'Duración', projects: ['Cliente Vidal', 'Web propia', 'Administración'], samples: ['Diseño de la portada', 'Presupuesto trimestral'],
      report: 'Para facturar', rate: 'Precio por hora (€)', hours: 'Horas', amount: 'Importe', total: 'Total',
      featuresTitle: 'Qué hace',
      features: [['Cronómetro', 'Un botón para empezar y parar. Si cierras la pestaña por error, en el producto real sigue contando.'], ['Informe mensual', 'Horas e importe por cliente, listos para copiar a la factura.'], ['Equipo', 'Cada persona apunta lo suyo y tú ves el total por proyecto.']],
      priceTitle: 'Precios', monthly: 'Pago mensual', yearly: 'Pago anual', team: 'Personas en tu equipo',
      perMonth: 'al mes', per: 'por persona y mes', save: 'Ahorras', perYear: 'al año', free: 'Para una sola persona con dos proyectos es gratis.',
      faq: [['¿Necesito tarjeta para empezar?', 'No. El plan gratuito no pide ningún método de pago.'], ['¿Puedo cambiar de plan?', 'Cuando quieras, sin permanencia.'], ['¿Mis datos están seguros?', 'En un producto real irían cifrados y nunca se venderían a terceros.']],
      formTitle: 'Tu cuenta de prueba', name: 'Nombre del equipo', email: 'Correo de trabajo', send: 'Crear (simulado)',
      ready: 'Cuenta creada', readyText: 'ya tiene su espacio. En un producto real entrarías ahora al panel.', close: 'Cerrar',
      fictional: 'Aplicación ficticia creada para esta demo.'
    },
    {
      nav: { try: 'Try it', price: 'Pricing', faq: 'FAQ' }, signup: 'Sign up',
      title: 'Time tracking by project', lead: 'Log your time while you work and at month end you will know what to invoice each client. Use it right here, no account needed.',
      placeholder: 'What are you working on?', taskLabel: 'Task', projectLabel: 'Project', start: 'Start', stop: 'Stop', untitled: 'Untitled',
      today: 'Today’s log', duration: 'Duration', projects: ['Client Vidal', 'Own website', 'Admin'], samples: ['Homepage design', 'Quarterly budget'],
      report: 'To invoice', rate: 'Hourly rate (€)', hours: 'Hours', amount: 'Amount', total: 'Total',
      featuresTitle: 'What it does',
      features: [['Timer', 'One button to start and stop. In the real product it keeps counting if you close the tab by mistake.'], ['Monthly report', 'Hours and amount per client, ready to copy into the invoice.'], ['Team', 'Everyone logs their own and you see the total per project.']],
      priceTitle: 'Pricing', monthly: 'Monthly billing', yearly: 'Yearly billing', team: 'People in your team',
      perMonth: 'per month', per: 'per person per month', save: 'You save', perYear: 'a year', free: 'Free for one person with two projects.',
      faq: [['Do I need a card to start?', 'No. The free plan asks for no payment method.'], ['Can I change plans?', 'Any time, no lock-in.'], ['Is my data safe?', 'In a real product it would be encrypted and never sold.']],
      formTitle: 'Your test account', name: 'Team name', email: 'Work email', send: 'Create (simulated)',
      ready: 'Account created', readyText: 'has its space. In a real product you would now enter the app.', close: 'Close',
      fictional: 'Fictional application made for this demo.'
    }
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected price(value: number): string {
    return money(value, this.lang.lang());
  }

  protected setRate(value: string): void {
    const rate = Number(value);
    this.rate.set(Number.isFinite(rate) ? Math.min(Math.max(rate, 0), 500) : 0);
  }

  protected toggleTimer(): void {
    if (!this.running()) {
      this.startedAt = Date.now();
      this.running.set(true);
      // Se calcula desde la hora de inicio: las pestañas en segundo plano no lo retrasan.
      this.timer = setInterval(() => this.elapsed.set(Math.floor((Date.now() - this.startedAt) / 1000)), 250);
      return;
    }
    clearInterval(this.timer);
    const seconds = Math.max(Math.floor((Date.now() - this.startedAt) / 1000), 1);
    this.entries.update(list => [
      { id: this.startedAt, task: this.task().trim() || this.t().untitled, project: this.project(), seconds },
      ...list
    ]);
    this.running.set(false);
    this.elapsed.set(0);
    this.task.set('');
    this.guide.done('saas', 0);
  }

  protected setTeam(value: string): void {
    this.team.set(Number(value));
    this.guide.done('saas', 1);
  }

  protected openSignup(): void {
    this.account.set('');
    this.signupOpen.set(true);
  }

  protected create(event: Event): void {
    event.preventDefault();
    const name = String(new FormData(event.target as HTMLFormElement).get('team') ?? '').trim();
    if (!name) return;
    this.sending.run(() => {
      this.account.set(name);
      this.guide.done('saas', 2);
    });
  }
}
