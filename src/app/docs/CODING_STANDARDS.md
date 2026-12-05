# SIN CENSURA - Normas de programación

## 1. Objetivo

Establecer las normas de desarrollo para SIN CENSURA, utilizando Ionic, Angular y TypeScript.

El objetivo es mantener una aplicación modular, mantenible, escalable y consistente, evitando duplicación de código y separación incorrecta de responsabilidades.

Todos los desarrollos deben respetar la arquitectura existente y seguir las convenciones definidas en este documento.

## 2. Tecnologías principales

| Tecnología | Responsabilidad |
|---|---|
| Ionic | Componentes e interfaz móvil |
| Angular | Arquitectura, componentes y gestión de estados |
| TypeScript | Lenguaje principal |
| SCSS | Estilos y diseño visual |
| RxJS | Programación reactiva y flujos asíncronos |
| Angular Router | Navegación entre pantallas |
| Capacitor | Acceso a funcionalidades nativas del dispositivo |
| REST API | Comunicación futura con el backend |
| PostgreSQL | Persistencia futura de información |

No incorporar librerías adicionales sin justificar su necesidad.

## 3. Arquitectura del proyecto

La aplicación debe mantener una separación clara entre lógica de negocio, presentación, comunicación y componentes reutilizables.

### Estructura principal

```text
src/
├── app/
│   ├── core/
│   │   ├── dtos/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/
│   │
│   ├── docs/
│   │
│   ├── pages/
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── directives/
│   │   └── pipes/
│   │
│   ├── app.component.html
│   ├── app.component.scss
│   ├── app.component.ts
│   └── app.routes.ts
│
├── assets/
│
└── environments/
```

### Responsabilidades

**core/**
- Contiene servicios y elementos centrales de la aplicación.
- Centraliza la comunicación con servicios externos.
- Define modelos y estructuras de intercambio de información.
- Contiene interceptores HTTP.
- No debe almacenar componentes visuales específicos de una pantalla.

**core/dtos/**
- Define estructuras de entrada y salida de información.
- Representa los contratos de comunicación con la API.
- No debe utilizarse para almacenar lógica de presentación.

**core/models/**
- Define entidades y modelos del dominio.
- Representa conceptos como jugadores, cartas, categorías y partidas.
- Mantiene independientes los modelos de dominio de los DTOs de la API.

**core/services/**
- Gestiona la lógica de negocio compartida.
- Centraliza operaciones relacionadas con cartas, jugadores, partidas y configuraciones.
- Administra la comunicación con la API cuando se implemente.

**core/interceptors/**
- Gestiona encabezados HTTP.
- Maneja errores generales de comunicación.
- Implementa autenticación cuando sea necesaria.
- No debe contener lógica específica de las pantallas.

**docs/**
- Contiene la documentación técnica y funcional del proyecto.
- Define los objetivos, alcance y visión general de SIN CENSURA.
- Establece los estándares de programación y buenas prácticas de desarrollo.
- Documenta la arquitectura, organización de carpetas y responsabilidades de cada módulo.
- Define los lineamientos de diseño visual, interfaz y experiencia de usuario.
- Establece las políticas de seguridad, privacidad y protección de datos.
- Documenta la planificación de futuras integraciones con API REST y PostgreSQL.
- Sirve como referencia para desarrolladores y herramientas de IA que trabajen en el proyecto.
- Debe mantenerse actualizada conforme evolucione la aplicación.

**pages/**
- Contiene las pantallas principales.
- Cada página debe tener una responsabilidad definida.
- No debe concentrar toda la lógica del juego en sus componentes.

**shared/**
- Contiene componentes visuales reutilizables.
- Puede incluir componentes Ionic personalizados, directivas y pipes.
- No debe contener lógica de negocio específica de una pantalla.

**assets/**
- Almacena imágenes, iconos, ilustraciones, tipografías y otros recursos.

**environments/**
- Contiene configuraciones específicas de cada entorno.
- No debe almacenar contraseñas, claves privadas ni secretos.

## 4. Convenciones de programación

### TypeScript

- Utilizar TypeScript en todos los componentes, servicios y modelos.
- Preferir `const` y utilizar `let` cuando sea necesario.
- Evitar el uso de `any`.
- Definir tipos e interfaces explícitos.
- Mantener funciones pequeñas y con responsabilidades específicas.
- Evitar variables globales.
- Evitar duplicación de código.
- Utilizar programación asíncrona de manera controlada.
- No utilizar `eval()` ni ejecución dinámica de código.

### Nomenclatura

| Elemento | Convención | Ejemplo |
|---|---|---|
| Clases | PascalCase | `GameService` |
| Interfaces | PascalCase | `Player` |
| Variables | camelCase | `currentPlayer` |
| Funciones | camelCase | `drawCard()` |
| Constantes | UPPER_SNAKE_CASE | `MAX_PLAYERS` |
| Componentes | kebab-case | `playing-card` |
| Servicios | kebab-case | `game.service.ts` |
| Modelos | kebab-case | `player.model.ts` |
| DTOs | kebab-case | `create-game.dto.ts` |

### Componentes Angular

- Preferir componentes pequeños y reutilizables.
- Utilizar componentes standalone cuando corresponda a la arquitectura del proyecto.
- Mantener separada la lógica de presentación de la lógica de negocio.
- Evitar componentes excesivamente grandes.
- Utilizar `@Input` y `@Output` cuando sea apropiado para la comunicación entre componentes.
- Evitar manipular directamente el DOM.
- Utilizar las herramientas de Angular para gestionar el ciclo de vida.
- Limpiar suscripciones cuando sea necesario.

### Plantillas HTML

- Utilizar HTML semántico.
- Evitar expresiones complejas en las plantillas.
- No implementar lógica de negocio dentro del HTML.
- Utilizar las directivas y el control de flujo de Angular.
- Mantener una estructura clara y accesible.
- Evitar estilos inline.

## 5. Normas de desarrollo con Ionic

### Componentes

- Priorizar los componentes oficiales de Ionic cuando sean adecuados.
- Utilizar `ion-content` como contenedor principal de contenido.
- Utilizar `ion-header` y `ion-toolbar` para encabezados cuando corresponda.
- Utilizar `ion-button` para acciones.
- Utilizar `ion-modal` para ventanas modales.
- Utilizar `ion-card` únicamente cuando aporte valor a la interfaz.
- Utilizar `ion-icon` para iconografía.
- Evitar crear componentes personalizados cuando Ionic ya proporcione una solución adecuada.

### Experiencia móvil

- Desarrollar con enfoque Mobile First.
- Considerar diferentes tamaños de pantalla.
- Respetar las áreas seguras de dispositivos móviles.
- Evitar desplazamientos horizontales innecesarios.
- Mantener controles táctiles cómodos.
- Evitar interacciones que dependan exclusivamente de gestos.
- Mantener una navegación intuitiva.
- Considerar el comportamiento del teclado virtual.
- Comprobar el funcionamiento en Android e iOS cuando se utilice Capacitor.

### Navegación

- Utilizar Angular Router para gestionar las rutas.
- Mantener las rutas organizadas en `app.routes.ts` o en archivos de rutas específicos cuando crezca el proyecto.
- Evitar navegación manual mediante manipulación de URLs.
- Implementar protección de rutas únicamente cuando existan funcionalidades que lo requieran.
- Evitar duplicar pantallas para dispositivos diferentes si pueden resolverse mediante diseño responsive.

## 6. Gestión de estilos

### SCSS

- Utilizar SCSS como lenguaje principal de estilos.
- Mantener separados los estilos de cada componente.
- Evitar estilos globales innecesarios.
- Centralizar variables de diseño.
- Evitar el uso excesivo de `!important`.
- No duplicar reglas CSS.
- Mantener consistencia entre componentes.

### Identidad visual

SIN CENSURA utiliza una identidad visual inspirada en interfaces premium de Apple, combinada con una estética editorial y provocadora.

Utilizar los tokens de diseño definidos en [UI_GUIDE.md](./UI_GUIDE.md); esta paleta es la referencia única compartida con [VISUAL_STYLE.md](./VISUAL_STYLE.md). Los tokens aún deben implementarse en `src/theme/variables.scss`.

| Color | Código | Uso |
|---|---|---|
| `--bg` | `#0E0E10` | Fondo de pantalla |
| `--surface` | `#1C1C1E` | Campos, grupos y superficies |
| `--surface-2` | `#2C2C2E` | Elementos elevados |
| `--label` | `#F5F5F7` | Texto principal |
| `--label-secondary` | `#A1A1A6` | Texto secundario |
| `--label-tertiary` | `#6E6E73` | Notas y placeholders |
| `--accent` | `#FF453A` | Acciones principales y énfasis |
| `--accent-pressed` | `#E5392F` | Estado presionado |
| `--card-cream` | `#F5F1E8` | Cartas de «Confiesa» |
| `--card-red` | `#FF453A` | Cartas de «¿Qué prefieres?» |
| `--card-pink` | `#FF5FA2` | Cartas de «Morbo» |

Reglas:
- Mantener consistencia visual.
- Priorizar tipografía legible.
- Utilizar espacios y márgenes equilibrados.
- Evitar saturación de elementos.
- Mantener animaciones suaves.
- Respetar las preferencias de movimiento reducido.
- No sacrificar usabilidad por estética.

## 7. Lógica del juego

La lógica del juego debe estar separada de los componentes visuales.

Responsabilidades principales:

**Gestión de cartas**
- Obtener cartas disponibles.
- Mezclar el mazo.
- Seleccionar cartas aleatorias.
- Evitar repeticiones hasta agotar el mazo.
- Filtrar por categorías e intensidad.

**Gestión de jugadores**
- Registrar participantes.
- Controlar turnos.
- Identificar al jugador actual.
- Avanzar al siguiente participante.

**Gestión de partidas**
- Crear partidas.
- Configurar reglas.
- Controlar rondas.
- Gestionar cartas utilizadas.
- Reiniciar partidas.

**Reglas de interacción**
- Permitir responder o pasar.
- No obligar a consumir alcohol.
- Ofrecer alternativas sin alcohol.
- Permitir excluir categorías.
- Mantener el derecho a pasar sin presión.

Los componentes visuales deben consumir los servicios correspondientes y presentar sus resultados.

## 8. Gestión de datos

Los datos deben tener una estructura definida y consistente.

Ejemplo de modelo de carta:

```typescript
export interface Card {
  id: string;
  categoryId: string;
  question: string;
  intensity: number;
  status: 'draft' | 'published' | 'archived';
}
```

Ejemplo de jugador:

```typescript
export interface Player {
  id: string;
  name: string;
}
```

Ejemplo de partida:

```typescript
export interface Game {
  id: string;
  players: Player[];
  currentPlayerIndex: number;
  round: number;
  usedCardIds: string[];
  status: 'waiting' | 'playing' | 'finished';
}
```

Reglas:
- Utilizar identificadores únicos.
- Validar los datos antes de utilizarlos.
- Evitar almacenar información duplicada.
- No mezclar modelos de dominio con DTOs.
- Mantener los datos independientes de la interfaz.

## 9. Comunicación con API

Cuando se implemente un backend:

- Centralizar las peticiones HTTP en servicios Angular.
- Utilizar `HttpClient`.
- Definir DTOs para las solicitudes y respuestas.
- Manejar errores de comunicación.
- Evitar peticiones HTTP directamente desde componentes.
- Configurar la URL base mediante environments.
- Utilizar interceptores cuando sea necesario.
- Validar la información tanto en frontend como en backend.
- No almacenar credenciales sensibles en el código cliente.

La aplicación debe poder consumir información de una API sin modificar completamente sus componentes visuales.

## 10. Seguridad

- Validar toda entrada proporcionada por el usuario.
- Evitar insertar contenido mediante `innerHTML` sin sanitización.
- No utilizar `eval()`.
- No incluir credenciales privadas en el frontend.
- Utilizar HTTPS para comunicaciones externas.
- No guardar respuestas íntimas de los participantes por defecto.
- No recopilar información personal innecesaria.
- Permitir eliminar configuraciones y datos locales.
- No confiar exclusivamente en validaciones realizadas desde el cliente.
- Mantener actualizadas las dependencias.
- Revisar permisos solicitados por Capacitor.

La clasificación +18 debe contemplarse en la publicación y distribución de la aplicación. Un aviso visual de edad no constituye una verificación de edad.

## 11. Pruebas y calidad

Cada funcionalidad debe probarse antes de considerarse terminada.

### Pruebas funcionales
- Creación de partidas.
- Registro de participantes.
- Cambio de turnos.
- Selección de cartas.
- Mezcla de mazos.
- Filtros por categoría.
- Filtros por intensidad.
- Reinicio de partidas.
- Manejo de mazos vacíos.

### Pruebas de interfaz
- Diseño responsive.
- Navegación.
- Modales.
- Botones.
- Animaciones.
- Estados de carga y error.
- Compatibilidad con dispositivos móviles.

### Pruebas técnicas
- Pruebas unitarias de servicios.
- Pruebas de componentes.
- Verificación de compilación.
- Revisión de errores en consola.
- Comprobación de suscripciones y recursos.

No considerar una funcionalidad terminada únicamente porque la pantalla se visualice correctamente.

## 12. Buenas prácticas generales

1. No modificar archivos que no estén relacionados con la funcionalidad solicitada.
2. Revisar la arquitectura existente antes de implementar cambios.
3. Reutilizar servicios y componentes existentes.
4. No duplicar lógica.
5. No introducir dependencias innecesarias.
6. No crear carpetas o archivos sin una responsabilidad clara.
7. No implementar funcionalidades futuras sin autorización.
8. Mantener compatibilidad con la versión instalada de Angular e Ionic.
9. Documentar las decisiones arquitectónicas importantes.
10. Verificar que el proyecto compile después de cada cambio importante.

## 13. Criterios para aceptar una implementación

Una implementación se considera terminada cuando:

- Cumple con el comportamiento solicitado.
- Respeta la arquitectura del proyecto.
- Sigue las convenciones de nomenclatura.
- No introduce duplicación innecesaria.
- Funciona correctamente en dispositivos móviles.
- Mantiene la identidad visual de SIN CENSURA.
- No presenta errores de compilación.
- Incluye pruebas cuando corresponda.
- No introduce vulnerabilidades evidentes.
- No rompe funcionalidades existentes.

---

**Principio fundamental:** desarrollar SIN CENSURA como una aplicación móvil modular, donde Ionic se encargue de la experiencia de interfaz, Angular de la arquitectura y la lógica de aplicación, y los servicios mantengan las reglas del juego independientes de las pantallas.