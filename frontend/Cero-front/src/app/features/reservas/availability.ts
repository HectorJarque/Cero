export const LUNCH = ['13:00', '13:30', '14:00', '14:30', '15:00'];
export const DINNER = ['20:00', '20:30', '21:00', '21:30', '22:00'];

export interface Slot {
  time: string;
  tables: number;
  available: boolean;
}

/** Fecha local en formato YYYY-MM-DD (toISOString daría el día en UTC). */
export function isoLocal(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function parseIso(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return match ? new Date(+match[1], +match[2] - 1, +match[3]) : null;
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** El restaurante cierra los lunes. */
export function isClosed(iso: string): boolean {
  return parseIso(iso)?.getDay() === 1;
}

/** Primer día, a partir de `from`, en el que el restaurante abre. */
export function nextOpenDay(from: Date): string {
  const iso = isoLocal(from);
  return isClosed(iso) ? isoLocal(addDays(from, 1)) : iso;
}

/** Ocupación inventada pero estable: la misma fecha y hora dan siempre lo mismo. */
function seededTables(key: string): number {
  let hash = 7;
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  return hash % 5;
}

export function slotsFor(iso: string, times: string[], guests: number, now: Date): Slot[] {
  if (!parseIso(iso) || isClosed(iso) || iso < isoLocal(now)) return [];
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  return times.map(time => {
    const [h, m] = time.split(':').map(Number);
    const past = iso === isoLocal(now) && h * 60 + m <= minutesNow;
    const tables = past ? 0 : seededTables(iso + time);
    // Los grupos de más de 6 necesitan juntar dos mesas.
    return { time, tables, available: tables >= (guests > 6 ? 2 : 1) };
  });
}
