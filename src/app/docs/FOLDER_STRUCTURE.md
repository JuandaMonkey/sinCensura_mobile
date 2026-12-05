# SIN CENSURA - Estructura de carpetas

## Estructura actual

```text
src/
├── app/
│   ├── core/
│   │   ├── dtos/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/
│   ├── docs/
│   ├── pages/
│   │   └── home/
│   │       ├── home.page.html
│   │       ├── home.page.scss
│   │       ├── home.page.spec.ts
│   │       └── home.page.ts
│   ├── shared/
│   │   ├── components/
│   │   ├── directives/
│   │   └── pipes/
│   ├── app.component.html
│   ├── app.component.scss
│   ├── app.component.ts
│   ├── app.component.spec.ts
│   └── app.routes.ts
│
├── assets/
├── environments/
├── theme/
├── global.scss
├── index.html
└── main.ts
```

La aplicación está en una etapa inicial: `app.component` contiene el contenedor Ionic, `app.routes.ts` dirige la ruta raíz a la pantalla de inicio y `pages/home` contiene la configuración inicial responsive. Las carpetas de módulos de negocio que aparecen a continuación son una estructura objetivo, no carpetas que ya existan.

## Estructura propuesta para crecer

```text
src/app/
├── core/
│   ├── dtos/
│   ├── interceptors/
│   ├── models/
│   └── services/
├── docs/
├── pages/
└── shared/
    ├── components/
    ├── directives/
    └── pipes/