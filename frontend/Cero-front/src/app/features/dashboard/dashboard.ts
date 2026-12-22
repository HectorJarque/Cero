import { Component, computed, inject, signal } from '@angular/core';
import { GuideService } from '../../core/guide';
import { LangService, money, plain, texts } from '../../core/lang';
import { Icon } from '../../shared/icon';
import { addDays, isoLocal } from '../reservas/availability';

export type Status = 'pending' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: number;
  customer: string;
  daysAgo: number;
  total: number;
  status: Status;
}

const NAMES = ['Marina Solís', 'Adrián Ferrer', 'Laura Gómez', 'Pau Ibáñez', 'Noa Castells', 'Rubén Ortiz', 'Carla Peris', 'Iván Bosch'];
const AMOUNTS = [64, 38, 92.5, 16.5, 51.5, 22, 34, 78, 29.5, 45];

/** Pedidos de ejemplo repartidos en los últimos 30 días, siempre relativos a hoy. */
const ORDERS: Order[] = Array.from({ length: 36 }, (_, i) => ({
  id: 1077 - i,
  customer: NAMES[(i * 3) % NAMES.length],
  daysAgo: Math.floor((i * 30) / 36),
  total: AMOUNTS[(i * 7) % AMOUNTS.length],
  status: i < 3 ? 'pending' : i === 5 || i === 17 ? 'cancelled' : i < 9 ? 'shipped' : 'delivered'
}));

const PRODUCTS = [
  { id: 'jarra', es: 'Jarra Crema', en: 'Cream pitcher', stock: 9, price: 34 },
  { id: 'taza', es: 'Taza Limón', en: 'Lemon cup', stock: 23, price: 16.5 },
  { id: 'farolillos', es: 'Pareja de farolillos', en: 'Pair of lanterns', stock: 3, price: 39 },
  { id: 'vasija', es: 'Vasija Duna', en: 'Dune pot', stock: 2, price: 28 },
  { id: 'posavasos', es: 'Posavasos Mosaico', en: 'Mosaic coasters', stock: 15, price: 24 }
];

const LOW_STOCK = 5;

@Component({
  selector: 'app-dashboard',
  imports: [Icon],
  host: { '[class.dark]': 'dark()' },
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private readonly guide = inject(GuideService);
  protected readonly lang = inject(LangService);

  protected readonly views = ['summary', 'orders', 'stock', 'customers'] as const;
  protected readonly view = signal<'summary' | 'orders' | 'stock' | 'customers'>('summary');
  protected readonly dark = signal(false);
  protected readonly range = signal<7 | 30>(7);
  protected readonly orders = signal(ORDERS);
  protected readonly products = signal(PRODUCTS);
  protected readonly query = signal('');
  protected readonly status = signal<Status | 'all'>('all');
  protected readonly statuses: Status[] = ['pending', 'shipped', 'delivered', 'cancelled'];
  protected readonly low = LOW_STOCK;

  private readonly inRange = computed(() => this.orders().filter(o => o.daysAgo < this.range()));

  protected readonly kpis = computed(() => {
    const valid = this.inRange().filter(o => o.status !== 'cancelled');
    const income = valid.reduce((sum, o) => sum + o.total, 0);
    return {
      income,
      orders: valid.length,
      average: valid.length ? income / valid.length : 0,
      pending: this.orders().filter(o => o.status === 'pending').length
    };
  });

  /** Ventas por día (7 días) o por tramo de 5 días (30 días). */
  protected readonly chart = computed(() => {
    const step = this.range() === 7 ? 1 : 5;
    const locale = this.lang.lang() === 'es' ? 'es-ES' : 'en-GB';
    const bars = Array.from({ length: this.range() / step }, (_, i) => {
      const from = i * step;
      const total = this.inRange()
        .filter(o => o.status !== 'cancelled' && o.daysAgo >= from && o.daysAgo < from + step)
        .reduce((sum, o) => sum + o.total, 0);
      const day = addDays(new Date(), -(from + step - 1));
      const label = day.toLocaleDateString(locale, step === 1 ? { weekday: 'short' } : { day: 'numeric', month: 'short' });
      return { label, total };
    }).reverse();
    const max = Math.max(...bars.map(b => b.total), 1);
    return bars.map(b => ({ ...b, height: (b.total / max) * 100 }));
  });

  protected readonly lowProducts = computed(() => this.products().filter(p => p.stock <= LOW_STOCK));

  protected readonly filtered = computed(() => {
    const term = plain(this.query());
    return this.orders().filter(
      o => (this.status() === 'all' || o.status === this.status()) && plain(`${o.customer} #${o.id}`).includes(term)
    );
  });

  protected readonly customers = computed(() =>
    NAMES.map(name => {
      const own = this.orders().filter(o => o.customer === name && o.status !== 'cancelled');
      return { name, orders: own.length, spent: own.reduce((sum, o) => sum + o.total, 0) };
    }).sort((a, b) => b.spent - a.spent)
  );

  protected readonly t = texts(
    {
      views: { summary: 'Resumen', orders: 'Pedidos', stock: 'Inventario', customers: 'Clientes' },
      range: { 7: '7 días', 30: '30 días' }, theme: 'Cambiar entre modo claro y oscuro',
      income: 'Ingresos', count: 'Pedidos', average: 'Ticket medio', pending: 'Por enviar', sales: 'Ventas', lowTitle: 'Stock bajo',
      allGood: 'Todo el inventario está por encima del mínimo.', restock: 'Reponer 10', units: 'uds.', search: 'Cliente o número de pedido',
      all: 'Todos', statuses: { pending: 'Pendiente', shipped: 'Enviado', delivered: 'Entregado', cancelled: 'Cancelado' },
      order: 'Pedido', customer: 'Cliente', date: 'Fecha', total: 'Total', status: 'Estado', none: 'Ningún pedido coincide.',
      export: 'Exportar CSV', product: 'Producto', price: 'Precio', stock: 'Stock', spent: 'Total gastado', note: 'Datos inventados. Los cambios se pierden al recargar.'
    },
    {
      views: { summary: 'Overview', orders: 'Orders', stock: 'Inventory', customers: 'Customers' },
      range: { 7: '7 days', 30: '30 days' }, theme: 'Toggle light and dark mode',
      income: 'Revenue', count: 'Orders', average: 'Average order', pending: 'To ship', sales: 'Sales', lowTitle: 'Low stock',
      allGood: 'All inventory is above the minimum.', restock: 'Restock 10', units: 'units', search: 'Customer or order number',
      all: 'All', statuses: { pending: 'Pending', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' },
      order: 'Order', customer: 'Customer', date: 'Date', total: 'Total', status: 'Status', none: 'No orders match.',
      export: 'Export CSV', product: 'Product', price: 'Price', stock: 'Stock', spent: 'Total spent', note: 'Made-up data. Changes are lost on reload.'
    }
  );

  protected price(value: number): string {
    return money(value, this.lang.lang());
  }

  protected date(daysAgo: number): string {
    return addDays(new Date(), -daysAgo).toLocaleDateString(this.lang.lang() === 'es' ? 'es-ES' : 'en-GB', { day: '2-digit', month: 'short' });
  }

  protected setStatus(id: number, status: string): void {
    this.orders.update(list => list.map(o => (o.id === id ? { ...o, status: status as Status } : o)));
    this.guide.done('dashboard', 0);
  }

  protected restock(id: string): void {
    this.products.update(list => list.map(p => (p.id === id ? { ...p, stock: p.stock + 10 } : p)));
    this.guide.done('dashboard', 1);
  }

  protected exportCsv(): void {
    const ui = this.t();
    const rows = [
      [ui.order, ui.customer, ui.date, ui.total, ui.status],
      ...this.filtered().map(o => [
        String(o.id), o.customer, isoLocal(addDays(new Date(), -o.daysAgo)), o.total.toFixed(2), ui.statuses[o.status]
      ])
    ];
    // BOM y punto y coma para que Excel en español lo abra con acentos y columnas.
    const csv = '﻿' + rows.map(r => r.map(cell => `"${cell.replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pedidos.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.guide.done('dashboard', 2);
  }
}
