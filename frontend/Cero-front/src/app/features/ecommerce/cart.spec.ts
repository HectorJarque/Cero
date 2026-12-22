import { MAX_UNITS, setUnits, totals } from './cart';

describe('carrito', () => {
  const price = () => 19.99;

  it('suma sin errores de decimales y cobra envío por debajo del mínimo', () => {
    expect(totals({ a: 3 }, price)).toEqual({ units: 3, subtotal: 59.97, shipping: 5.9, total: 65.87 });
  });

  it('regala el envío a partir del mínimo y no lo cobra con el carrito vacío', () => {
    expect(totals({ a: 4 }, price).shipping).toBe(0);
    expect(totals({}, price).total).toBe(0);
  });

  it('limita las unidades y quita el producto al llegar a cero', () => {
    expect(setUnits({}, 'a', 99)).toEqual({ a: MAX_UNITS });
    expect(setUnits({ a: 1 }, 'a', 0)).toEqual({});
  });
});
