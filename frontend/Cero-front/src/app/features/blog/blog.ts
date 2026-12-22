import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, plain, texts } from '../../core/lang';
import { DialogDirective } from '../../shared/dialog';
import { Icon } from '../../shared/icon';
import { ARTICLES, Article, Topic } from './articles';

@Component({
  selector: 'app-blog',
  imports: [Reveal, DialogDirective, Icon],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {
  private readonly guide = inject(GuideService);
  protected readonly lang = inject(LangService);

  protected readonly topics = ['all', 'recetas', 'tradiciones', 'huerta', 'vida'] as const;
  protected readonly topic = signal<Topic | 'all'>('all');
  protected readonly query = signal('');
  protected readonly open = signal<Article | null>(null);
  protected readonly servings = signal(4);
  protected readonly subscribed = signal(false);
  protected readonly year = new Date().getFullYear();
  protected readonly featured = ARTICLES[0];

  protected readonly results = computed(() => {
    const term = plain(this.query());
    const lang = this.lang.lang();
    return ARTICLES.filter(a => {
      const text = a[lang];
      const haystack = [text.title, text.excerpt, ...text.body, ...(a.recipe?.ingredients.map(i => i[lang]) ?? [])].join(' ');
      return (this.topic() === 'all' || a.topic === this.topic()) && plain(haystack).includes(term);
    });
  });

  protected readonly t = texts(
    {
      tagline: 'Recetas de casa, algo de huerta y vida en Valencia', featured: 'La receta de la semana', read: 'Leer', min: 'min de lectura',
      topics: { all: 'Todo', recetas: 'Recetas', tradiciones: 'Tradiciones', huerta: 'Huerta', vida: 'Vida local' },
      search: 'Busca: arroz, riego, chufa…', none: 'No hay nada con esas palabras. Prueba con otras.', clear: 'Ver todo',
      recipe: 'Ingredientes', servings: 'Raciones', ready: 'Lista en', minutes: 'minutos', less: 'Menos raciones', more: 'Más raciones', close: 'Cerrar',
      about: 'Lo escribimos Marisa y Toni, entre recetas de familia y ratos en el huerto. Sin prisas.',
      news: 'Una receta cada semana en tu correo', email: 'Tu correo', join: 'Apuntarme (simulado)', joined: '¡Apuntado! En un blog real te llegaría la próxima receta.',
      fictional: 'Blog ficticio creado para esta demo.'
    },
    {
      tagline: 'Home recipes, a bit of gardening and life in Valencia', featured: 'Recipe of the week', read: 'Read', min: 'min read',
      topics: { all: 'All', recetas: 'Recipes', tradiciones: 'Traditions', huerta: 'Garden', vida: 'Local life' },
      search: 'Search: rice, water, tiger nuts…', none: 'Nothing with those words. Try others.', clear: 'Show all',
      recipe: 'Ingredients', servings: 'Servings', ready: 'Ready in', minutes: 'minutes', less: 'Fewer servings', more: 'More servings', close: 'Close',
      about: 'Written by Marisa and Toni, between family recipes and time on the vegetable patch. No rush.',
      news: 'A recipe in your inbox every week', email: 'Your email', join: 'Subscribe (simulated)', joined: 'Done! On a real blog the next recipe would be on its way.',
      fictional: 'Fictional blog made for this demo.'
    }
  );

  protected date(iso: string): string {
    return new Date(`${iso}T12:00:00`).toLocaleDateString(this.lang.lang() === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long' });
  }

  /** Cantidad del ingrediente para las raciones elegidas. */
  protected amount(base: number, article: Article): string {
    const value = (base / article.recipe!.servings) * this.servings();
    return new Intl.NumberFormat(this.lang.lang(), { maximumFractionDigits: 1 }).format(value);
  }

  protected search(value: string): void {
    this.query.set(value);
    if (value.trim().length > 2) this.guide.done('blog', 0);
  }

  protected read(article: Article): void {
    this.servings.set(article.recipe?.servings ?? 4);
    this.open.set(article);
    this.guide.done('blog', 1);
  }

  protected serve(delta: number): void {
    this.servings.update(n => Math.min(Math.max(n + delta, 1), 12));
    this.guide.done('blog', 2);
  }

  protected clear(): void {
    this.query.set('');
    this.topic.set('all');
  }

  protected subscribe(event: Event): void {
    event.preventDefault();
    this.subscribed.set(true);
  }
}
