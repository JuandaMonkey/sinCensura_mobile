# SIN CENSURA - Estructura de carpetas

## Estructura actual

```text
src/
├── app/
│   ├── docs/
│   ├── app.component.html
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

La aplicación está en una etapa inicial: `app.component` contiene el contenedor Ionic y `app.routes.ts` declara la ruta raíz. Las carpetas de módulos de negocio que aparecen a continuación son una estructura objetivo, no carpetas que ya existan.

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