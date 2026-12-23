# Demos de Héctor Jarque

Ocho webs de negocios ficticios que se pueden probar (demos.hjarque.com). Angular, sin backend: nada se envía ni se guarda.

```bash
npm ci
npm start          # http://localhost:4200
npm test           # pruebas
npm run build      # compilación de producción en dist/
```

Despliegue: `docker compose up -d --build`.

- `src/app/core/demos.ts`: lista de demos, textos de la barra y correo de contacto.
- `src/app/features/<demo>/`: cada demo, independiente, con sus textos en español e inglés.
