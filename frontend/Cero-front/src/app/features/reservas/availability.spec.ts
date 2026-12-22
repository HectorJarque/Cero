import { DINNER, LUNCH, isClosed, isoLocal, nextOpenDay, slotsFor } from './availability';

describe('disponibilidad', () => {
  const now = new Date(2026, 11, 22, 14, 10); // martes

  it('usa la fecha local, no la de UTC', () => {
    expect(isoLocal(new Date(2026, 0, 1, 0, 30))).toBe('2026-01-01');
  });

  it('cierra los lunes', () => {
    expect(isClosed('2026-12-28')).toBe(true);
    expect(slotsFor('2026-12-28', LUNCH, 2, now)).toEqual([]);
    expect(nextOpenDay(new Date(2026, 11, 28))).toBe('2026-12-29');
  });

  it('no deja reservar horas ni días pasados', () => {
    const today = slotsFor('2026-12-22', LUNCH, 2, now);
    expect(today.filter(s => s.time <= '14:00').every(s => !s.available)).toBe(true);
    expect(slotsFor('2026-12-20', DINNER, 2, now)).toEqual([]);
  });

  it('pide dos mesas libres a los grupos grandes', () => {
    const big = slotsFor('2026-12-24', DINNER, 8, now);
    expect(big.every(s => s.available === s.tables >= 2)).toBe(true);
  });
});
