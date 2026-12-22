import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { DEMOS } from './core/demos';
import { LangService } from './core/lang';

describe('páginas', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('pinta cada demo en español y en inglés', { timeout: 30_000 }, async () => {
    const harness = await RouterTestingHarness.create();
    const lang = TestBed.inject(LangService);
    for (const demo of DEMOS) {
      for (const code of ['es', 'en'] as const) {
        lang.lang.set(code);
        await harness.navigateByUrl(`/${demo.id}`);
        await harness.fixture.whenStable();
        const text = harness.routeNativeElement?.textContent ?? '';
        expect(text.length, `${demo.id} ${code}`).toBeGreaterThan(200);
      }
    }
  });

  it('muestra la página 404 en una ruta que no existe', async () => {
    const harness = await RouterTestingHarness.create('/login');
    expect(harness.routeNativeElement?.textContent).toContain('404');
    expect(TestBed.inject(Router).url).toBe('/login');
  });
});
