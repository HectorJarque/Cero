export const FREE_SHIPPING_FROM = 60;
export const SHIPPING_COST = 5.9;
export const MAX_UNITS = 9;

/** Unidades por id de producto. */
export type Cart = Readonly<Record<string, number>>;

export function setUnits(cart: Cart, id: string, units: number): Cart {
  const next: Record<string, number> = { ...cart };
  if (units <= 0) delete next[id];
  else next[id] = Math.min(units, MAX_UNITS);
  return next;
}

export function totals(cart: Cart, priceOf: (id: string) => number) {
  const entries = Object.entries(cart);
  const units = entries.reduce((sum, [, n]) => sum + n, 0);
  // Se suma en céntimos para no arrastrar decimales.
  const subtotal = entries.reduce((sum, [id, n]) => sum + Math.round(priceOf(id) * 100) * n, 0) / 100;
  const shipping = units === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return { units, subtotal, shipping, total: Math.round((subtotal + shipping) * 100) / 100 };
}
