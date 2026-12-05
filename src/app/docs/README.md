# SIN CENSURA - documentación del proyecto

Este directorio reúne la documentación funcional y técnica de **SIN CENSURA**, un juego social de cartas dirigido a personas adultas (+18). Este README es el punto de entrada: presenta un orden de lectura recomendado y los pasos para preparar, ejecutar y validar el proyecto.

## Documentos

Se recomienda leerlos en este orden:

1. [Contexto del proyecto](./PROJECT_CONTEXT.md) — propósito, público, mecánicas y objetivos del producto.
2. [Estructura de carpetas](./FOLDER_STRUCTURE.md) — organización prevista del código y responsabilidades de sus áreas.
3. [Normas de programación](./CODING_STANDARDS.md) — convenciones para Angular, Ionic, TypeScript, estilos, datos y pruebas.
4. [Guía de UI y UX](./UI_GUIDE.md) — comportamiento y composición de las pantallas, accesibilidad y experiencia móvil.
5. [Identidad visual](./VISUAL_STYLE.md) — concepto, paleta y reglas gráficas de la marca.
6. [Seguridad](./SECURITY.md) — privacidad, validación de datos y recomendaciones de seguridad.

## Requisitos previos

- [Node.js](https://nodejs.org/) y npm, en versiones compatibles con Angular 22.
- Git para clonar y actualizar el repositorio.
- Un navegador moderno para ejecutar la aplicación web.
- Para las pruebas end-to-end, Chromium instalado mediante Playwright (ver [Pruebas](#pruebas-y-calidad)).

Comprueba que Node.js y npm estén disponibles:

```bash
node --version
npm --version
```

No se requiere configurar un archivo `.env` para iniciar la aplicación actualmente. Los archivos de entorno solo indican si la compilación es de producción; no contienen una URL de API ni credenciales.

## Preparación

Ejecuta estos comandos desde la raíz del repositorio:

```bash
npm ci
```

`npm ci` instala las versiones registradas en `package-lock.json`. Si modificas dependencias, actualiza el manifiesto y el archivo de bloqueo juntos.

## Ejecutar la aplicación

Inicia el servidor de desarrollo:

```bash
npm start
```

Abre [http://localhost:4200](http://localhost:4200) en el navegador. El servidor de desarrollo recarga la aplicación cuando detecta cambios.

Para generar una compilación:

```bash
npm run build
```

La configuración de Angular genera la salida web en `www/`.

## Pruebas y calidad

| Comando | Propósito |
|---|---|
| `npm run test:unit` | Ejecuta las pruebas unitarias una vez con Vitest. |
| `npm run test:unit:watch` | Ejecuta Vitest en modo de observación. |
| `npm run test:e2e` | Ejecuta las pruebas end-to-end con Playwright; inicia el servidor local automáticamente. |
| `npm test` | Ejecuta las pruebas unitarias y luego las end-to-end. |
| `npm run eslint` | Ejecuta ESLint sobre el código del proyecto. |
| `npm run lint` | Ejecuta ESLint, la comprobación de tipos de e2e y Prettier en modo de verificación. |

Si Playwright aún no tiene Chromium instalado en el equipo, instálalo una vez:

```bash
npx playwright install chromium
```

## Tecnologías y alcance actual

El proyecto está implementado como aplicación web con Angular standalone, Ionic, TypeScript y Capacitor. El servidor local y los comandos de esta guía sirven para trabajar con la versión web. Aunque Capacitor está configurado, la preparación de proyectos nativos para Android o iOS requiere sus herramientas y plataformas específicas y no forma parte de estos pasos.

La documentación plantea objetivos futuros como una API, una base de datos y sincronización; no son requisitos para ejecutar la aplicación localmente.

## Notas de vigencia de la documentación

- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) diferencia la visión del producto del estado actual: existe una pantalla responsive para configurar el inicio, pero aún no la mecánica del juego.
- [UI_GUIDE.md](./UI_GUIDE.md) define la paleta de referencia, compartida por [VISUAL_STYLE.md](./VISUAL_STYLE.md) y [CODING_STANDARDS.md](./CODING_STANDARDS.md). Los tokens están documentados, pero aún no centralizados en `src/theme/variables.scss`; la pantalla de inicio usa variables locales.
- [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) distingue la estructura existente —incluida `pages/home`— de la propuesta para futuras funcionalidades.