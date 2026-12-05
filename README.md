# SIN CENSURA

Aplicación web mobile-first para un juego social de cartas dirigido a personas adultas (+18). Está construida con Angular, Ionic, TypeScript y Capacitor.

## Requisitos

- Node.js y npm en versiones compatibles con Angular 22.
- Git.
- Chromium instalado mediante Playwright para ejecutar las pruebas end-to-end.

## Instalación y ejecución

Desde la raíz del repositorio, instala las dependencias y levanta el servidor de desarrollo:

```bash
npm ci
npm start
```

Abre [http://localhost:4200](http://localhost:4200).

Si Playwright aún no tiene Chromium instalado, ejecuta una vez:

```bash
npx playwright install chromium
```

## Comandos útiles

| Comando | Descripción |
|---|---|
| `npm run build` | Genera la compilación web en `www/`. |
| `npm run test:unit` | Ejecuta las pruebas unitarias con Vitest. |
| `npm run test:e2e` | Ejecuta las pruebas end-to-end con Playwright. |
| `npm test` | Ejecuta las pruebas unitarias y end-to-end. |
| `npm run lint` | Ejecuta las comprobaciones de lint, tipos de e2e y formato. |

## Documentación

Consulta la [guía de documentación](src/app/docs/README.md) para el orden de lectura, el contexto del proyecto y las guías de estructura, programación, UI/UX, identidad visual y seguridad.

> Nota: la [guía de documentación](src/app/docs/README.md) distingue el estado implementado de la visión futura y mantiene una paleta de diseño unificada. Los tokens visuales aún no están aplicados al tema de la aplicación.
