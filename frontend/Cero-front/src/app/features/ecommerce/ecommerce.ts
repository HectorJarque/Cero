import { pending } from '../../shared/pending';
import { Reveal } from '../../shared/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, money, plain, texts } from '../../core/lang';
import { DialogDirective } from '../../shared/dialog';
import { Icon } from '../../shared/icon';
import { Cart, FREE_SHIPPING_FROM, MAX_UNITS, setUnits, totals } from './cart';

type Category = 'mesa' | 'decoracion' | 'jarras';

interface Product {
  id: string;
  category: Category;
  price: number;
  img: string;
  es: [name: string, text: string];
  en: [name: string, text: string];
}

const PRODUCTS: Product[] = [
  { id: 'jarra', category: 'jarras', price: 34, img: '/img/ecommerce/jarra-agua.jpg',
    es: ['Jarra Crema', 'Un litro, pico fino y esmalte brillante por dentro.'], en: ['Cream pitcher', 'One litre, fine spout, glossy glaze inside.'] },
  { id: 'taza', category: 'mesa', price: 16.5, img: '/img/ecommerce/taza-ocre.jpg',
    es: ['Taza Limón con plato', 'Para el café de después de comer.'], en: ['Lemon cup and saucer', 'For the after-lunch coffee.'] },
  { id: 'farolillos', category: 'decoracion', price: 39, img: '/img/ecommerce/portavelas.jpg',
    es: ['Pareja de farolillos', 'Calados a mano. Dan una luz preciosa en la terraza.'], en: ['Pair of lanterns', 'Hand-pierced. Lovely light on the terrace.'] },
  { id: 'vasija', category: 'decoracion', price: 28, img: '/img/ecommerce/jarron-arena.jpg',
    es: ['Vasija Duna', 'Barro pintado a franjas, pieza única.'], en: ['Dune pot', 'Striped painted clay, one of a kind.'] },
  { id: 'posavasos', category: 'mesa', price: 24, img: '/img/ecommerce/set-platos.jpg',
    es: ['Posavasos Mosaico (6)', 'Seis dibujos distintos para mezclar.'], en: ['Mosaic coasters (6)', 'Six patterns to mix and match.'] },
  { id: 'fuentes', category: 'mesa', price: 42, img: '/img/ecommerce/cuenco-terracota.jpg',
    es: ['Fuente de borde rizado', 'Gres gris, para servir o como centro de mesa.'], en: ['Ruffle-edge dish', 'Grey stoneware, for serving or as a centrepiece.'] }
];

@Component({
  selector: 'app-ecommerce',
  imports: [Reveal, DialogDirective, Icon],
  templateUrl: './ecommerce.html',
  styleUrl: './ecommerce.css'
})
export class Ecommerce {
  private readonly guide = inject(GuideService);
  protected readonly sending = pending();
  protected readonly lang = inject(LangService);

  protected readonly categories = ['all', 'mesa', 'decoracion', 'jarras'] as const;
  protected readonly category = signal<Category | 'all'>('all');
  protected readonly query = signal('');
  protected readonly cart = signal<Cart>({});
  protected readonly cartOpen = signal(false);
  protected readonly step = signal<'cart' | 'checkout' | 'done'>('cart');
  protected readonly added = signal('');
  protected readonly year = new Date().getFullYear();

  protected readonly products = computed(() => {
    const term = plain(this.query());
    const category = this.category();
    const lang = this.lang.lang();
    return PRODUCTS.filter(p => (category === 'all' || p.category === category) && plain(p[lang].join(' ')).includes(term));
  });

  protected readonly summary = computed(() => totals(this.cart(), id => PRODUCTS.find(p => p.id === id)!.price));
  protected readonly lines = computed(() =>
    PRODUCTS.filter(p => this.cart()[p.id]).map(p => ({ ...p, units: this.cart()[p.id] }))
  );
  protected readonly missing = computed(() => Math.max(FREE_SHIPPING_FROM - this.summary().subtotal, 0));
  protected readonly progress = computed(() => Math.min((this.summary().subtotal / FREE_SHIPPING_FROM) * 100, 100));
  protected readonly max = MAX_UNITS;

  protected readonly t = texts(
    {
      banner: 'Envío gratis a partir de 60 € · 14 días para devolver', cart: 'Carrito', shop: 'Ver la colección',
      title: 'Barro, fuego y paciencia.', lead: 'Cerámica hecha a mano en un taller pequeño. No hay dos piezas iguales, y esa es la gracia.',
      collection: 'La colección', cats: { all: 'Todo', mesa: 'Mesa', decoracion: 'Decoración', jarras: 'Jarras' },
      search: 'Buscar una pieza', none: 'No hay piezas que coincidan.', clear: 'Quitar filtros', add: 'Añadir', addedMsg: 'añadido al carrito',
      yourCart: 'Tu carrito', close: 'Cerrar', empty: 'Todavía está vacío.', less: 'Quitar uno de', more: 'Añadir otro',
      missing: 'Te faltan', forFree: 'para el envío gratis', free: '¡Tienes envío gratis!', subtotal: 'Subtotal', shipping: 'Envío', gratis: 'Gratis',
      total: 'Total', checkout: 'Tramitar pedido', back: 'Volver al carrito', name: 'Nombre y apellidos', email: 'Correo', address: 'Dirección de envío',
      zip: 'Código postal', pay: 'Pagar (simulado)', noCard: 'No pedimos datos de tarjeta: es una demo.',
      thanks: '¡Pedido recibido!', thanksText: 'En una tienda real te llegaría ahora el correo de confirmación.', keep: 'Seguir mirando',
      perks: [['Envuelto a mano', 'Cada pieza viaja protegida para llegar entera.'], ['Apto para lavavajillas', 'Esmaltes sin plomo, pensados para usarse a diario.'], ['Del taller a tu casa', 'Sin intermediarios ni producción en serie.']],
      quote: '«Se nota que cada taza es distinta. Llegó con una nota escrita a mano».', quoteBy: 'Adrián, Castellón',
      fictional: 'Tienda ficticia creada para esta demo.'
    },
    {
      banner: 'Free shipping over €60 · 14-day returns', cart: 'Cart', shop: 'Shop the collection',
      title: 'Clay, fire and patience.', lead: 'Handmade ceramics from a small workshop. No two pieces are alike, and that’s the point.',
      collection: 'The collection', cats: { all: 'All', mesa: 'Table', decoracion: 'Decor', jarras: 'Pitchers' },
      search: 'Search for a piece', none: 'No pieces match.', clear: 'Clear filters', add: 'Add', addedMsg: 'added to the cart',
      yourCart: 'Your cart', close: 'Close', empty: 'Nothing here yet.', less: 'Remove one', more: 'Add one more',
      missing: 'You are', forFree: 'away from free shipping', free: 'You have free shipping!', subtotal: 'Subtotal', shipping: 'Shipping', gratis: 'Free',
      total: 'Total', checkout: 'Checkout', back: 'Back to cart', name: 'Full name', email: 'Email', address: 'Shipping address',
      zip: 'Postcode', pay: 'Pay (simulated)', noCard: 'No card details asked: this is a demo.',
      thanks: 'Order received!', thanksText: 'In a real shop the confirmation email would arrive now.', keep: 'Keep browsing',
      perks: [['Wrapped by hand', 'Every piece travels protected so it arrives whole.'], ['Dishwasher safe', 'Lead-free glazes made for daily use.'], ['From workshop to home', 'No middlemen, no mass production.']],
      quote: '“You can tell every cup is different. It arrived with a handwritten note.”', quoteBy: 'Adrián, Castellón',
      fictional: 'Fictional shop made for this demo.'
    }
  );

  protected price(value: number): string {
    return money(value, this.lang.lang());
  }

  protected filter(category: Category | 'all'): void {
    this.category.set(category);
    if (category !== 'all') this.guide.done('ecommerce', 0);
  }

  protected clear(): void {
    this.category.set('all');
    this.query.set('');
  }

  protected add(product: Product): void {
    this.units(product.id, (this.cart()[product.id] ?? 0) + 1);
    this.added.set(`${product[this.lang.lang()][0]} ${this.t().addedMsg}`);
    this.guide.done('ecommerce', 1);
  }

  protected units(id: string, units: number): void {
    this.cart.update(cart => setUnits(cart, id, units));
  }

  protected openCart(): void {
    this.step.set('cart');
    this.cartOpen.set(true);
  }

  protected pay(event: Event): void {
    event.preventDefault();
    if (!this.summary().units) return;
    this.sending.run(() => {
      this.cart.set({});
      this.step.set('done');
      this.guide.done('ecommerce', 2);
    });
  }
}
