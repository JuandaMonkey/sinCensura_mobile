# SIN CENSURA - Guía de UI y UX
 
## 1. Objetivo de experiencia
 
La interfaz debe sentirse como manipular una baraja física: cartas con presencia, jerarquía tipográfica editorial y acciones claras. Mantiene la identidad actual (fondo oscuro, rojo protagonista, titulares grandes con serif), pero con el acabado de una app nativa de Apple: superficies suaves, esquinas amplias, materiales translúcidos, sombras difusas y movimiento con física natural.
 
No debe parecer un dashboard, una red social ni una aplicación corporativa.
 
**Principios**
- **Suave, no tímida.** Menos bordes duros y líneas divisorias; más capas, radios y sombras.
- **Una sola cosa grita.** El titular y la carta dominan; todo lo demás es secundario.
- **Se siente nativa.** Gestos, hápticos, hojas inferiores (bottom sheets) y transiciones como en iOS.
- **Rápida.** Ninguna animación retrasa el ritmo del juego.
 
La experiencia principal se diseña primero para teléfonos y luego se adapta a tabletas y escritorio.
 
## 2. Dirección visual
 
### 2.1 Color (modo oscuro por defecto)
 
Esta es la paleta de referencia única del producto y debe mantenerse sincronizada con [VISUAL_STYLE.md](./VISUAL_STYLE.md) y [CODING_STANDARDS.md](./CODING_STANDARDS.md). Los tokens aún no están centralizados en `src/theme/variables.scss`; la pantalla de inicio usa variables CSS locales y adapta el rojo y el rosa a la referencia visual de la baraja.

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0E0E10` | Fondo de pantalla |
| `--surface` | `#1C1C1E` | Campos, grupos, tarjetas de UI |
| `--surface-2` | `#2C2C2E` | Elementos elevados, hover/pressed |
| `--separator` | `rgba(255,255,255,0.08)` | Separadores finos (solo cuando hagan falta) |
| `--label` | `#F5F5F7` | Texto principal |
| `--label-secondary` | `#A1A1A6` | Texto secundario |
| `--label-tertiary` | `#6E6E73` | Notas al pie, placeholders |
| `--accent` | `#FF453A` | Acción principal, énfasis, foco |
| `--accent-pressed` | `#E5392F` | Estado presionado |
| `--card-cream` | `#F5F1E8` | Carta «Confiesa» |
| `--card-red` | `#FF453A` | Carta «¿Qué prefieres?» |
| `--card-pink` | `#FF5FA2` | Carta «Morbo» |
 
Notas:
- El rojo baja ligeramente de saturación respecto a la versión anterior (más cercano al rojo del sistema iOS) para que no vibre sobre fondo oscuro.
- Evitar negro puro `#000` como fondo de contenido; usar `--bg`.
- El color nunca es el único indicador de intensidad o categoría (ver sección 6).
- Modo claro: opcional en una fase posterior. Si se agrega, usar los valores equivalentes del sistema y respetar `prefers-color-scheme`.
 
### 2.2 Tipografía
 
- **Display (titulares y texto de carta):** serif editorial en peso alto (por ejemplo `Playfair Display` o `ui-serif` / New York como respaldo). Se conserva «NO TE HAGAS **EL INOCENTE.**» con la segunda línea en rojo.
- **Interfaz:** fuente del sistema: `-apple-system, "SF Pro Text", "SF Pro Display", Inter, system-ui, sans-serif`.
- **Etiquetas pequeñas y metadatos** (ronda, IDs, «01 / 03»): sans con `letter-spacing: 0.06em` y mayúsculas, o monoespaciada solo para identificadores de carta.
- **Mínimo 12 px (0.75rem)** para cualquier texto; las instrucciones importantes, 15 px o más.
- Titular de inicio: `clamp(2.25rem, 9vw, 3.25rem)`, interlineado ajustado (≈ 0.95–1.0).
- Evitar tipografía mono diminuta en pie de página: es decorativa, no puede ser la única fuente de información crítica.
 
### 2.3 Formas, radios y profundidad
 
| Elemento | Radio | Notas |
|---|---|---|
| Cartas de juego | `28px` | Borde interior sutil `1px rgba(255,255,255,.12)` |
| Campos de texto / selector | `14px` | Fondo `--surface`, sin borde duro |
| Botón principal | `16px` (o píldora `999px`) | Alto mínimo 52 px |
| Hojas (modales) | `28px` arriba | Con *grabber* |
| Chips / etiquetas | `999px` | |
 
- **Sombras suaves y en capas** en vez de sombras negras duras:
```css
--shadow-card:
  0 1px 2px rgba(0,0,0,.30),
  0 8px 24px rgba(0,0,0,.35),
  0 24px 48px rgba(0,0,0,.25);
```
- **Material translúcido** para barras y hojas: `background: rgba(28,28,30,.72); backdrop-filter: blur(24px) saturate(180%);`
- Eliminar las líneas divisorias gruesas de la versión anterior (encabezado, «ANTES DE EMPEZAR», pie). Separar con espacio y, si hace falta, `--separator`.
- Los campos se agrupan como *inset grouped* de iOS: un contenedor `--surface` con filas separadas por líneas finas.
 
### 2.4 Movimiento
 
- Curvas de resorte (*spring*) en lugar de `ease` lineales: aproximar con `cubic-bezier(0.32, 0.72, 0, 1)`.
- Duraciones: toques y cambios de estado 150–200 ms; revelar carta 300–400 ms; hojas inferiores 350 ms.
- Botones: escala a `0.97` al presionar, con retorno suave.
- Cartas del hero: rotación ligera (≈ −6°, 0°, +6°) con flotación casi imperceptible. Se desactiva con `prefers-reduced-motion`.
- Háptica ligera (opcional, desactivable) al revelar carta, responder y pasar.
 
## 3. Arquitectura de pantallas
 
### 3.1 Inicio / configuración
Se mantiene la composición actual, de arriba abajo:
 
1. **Marca** SIN**CENSURA**® (CENSURA en rojo), alineada a la izquierda, sin línea divisoria debajo.
2. **Etiqueta de contexto** en rojo, centrada, pequeña: «La baraja que no deberías jugar».
3. **Titular grande:** «NO TE HAGAS / EL INOCENTE.» (serif, segunda línea en rojo).
4. **Mensaje de identidad** en `--label-secondary`: «Preguntas incómodas. Confesiones inesperadas. Y cero ganas de quedar bien.»
5. **Abanico de tres cartas** (crema «Confiesa», roja «¿Y si te ven?», rosa «Morbo»), rotadas, con sombra suave y esquinas de 28 px. Es el elemento visual dominante; centrado y sin cortarse en 320 px.
6. **Grupo «Antes de empezar»** (paso 01 / 03), como lista agrupada iOS:
   - **Jugadores:** campo de texto con ayuda «Separa los nombres con comas». Conserva el ejemplo «Alex, Dani, Fer, Sam» como *placeholder*, no como valor real.
   - **Intensidad:** selector. En móvil usar `ion-select` con `interface="action-sheet"` o un control segmentado (`ion-segment`) si son pocas opciones: Todas / Suave / Picante / Extrema.
7. **Botón principal «ME ATREVO →»**: rojo `--accent`, ancho completo, flecha a la derecha, esquinas 16 px, fijo en la parte baja sobre el área segura si el contenido hace scroll.
8. **Nota de respeto** bajo el botón: «Jueguen con respeto. Cualquiera puede pasar sin dar explicaciones.»
9. **Pie:** «Una noche. Muchos secretos.» y «Hecho para adultos · +18», en `--label-tertiary`, sin línea superior marcada.
 
Debe incluir en todo caso: marca, mensaje de identidad, nombres de participantes, selector de intensidad y acción principal.

**Estado implementado:** la ruta raíz ya presenta esta pantalla con marca, titular, abanico de cartas, campo de jugadores, selector de intensidad y acción principal. El campo acepta nombres separados por comas y la acción se habilita con al menos dos; al pulsarla confirma la configuración, pero todavía no inicia una partida porque la mesa y sus mecánicas no existen. El diseño se adapta desde 320 px, respeta las áreas seguras y permite el zoom del navegador. Los estilos están aislados en la página y usan tonos cercanos a la captura de referencia.
 
### 3.2 Mesa de juego
Debe incluir:
- Acción para salir o volver (botón de retroceso estilo iOS, con confirmación si se pierde progreso).
- Número de ronda.
- Jugador actual, con nombre grande y visible.
- Mazo visual y carta activa.
- Categoría, identificador y nivel de intensidad (con icono o etiqueta, no solo color).
- Texto de la pregunta.
- Acción principal: «Respondí».
- Acción secundaria: «Paso».
- Indicador de progreso del mazo (barra fina redondeada o «12 / 48»).
 
Disposición:
- La **carta ocupa el centro y ≈ 60–65 % del alto visible**; el mazo asoma detrás con 2 cartas desfasadas.
- Los botones quedan en la parte baja, dentro del área segura: «Respondí» (relleno `--accent`) y «Paso» (relleno `--surface-2`, texto `--label`).
- El color de la carta puede variar por categoría (crema, rojo, rosa) siempre acompañado de la etiqueta de categoría.
 
### 3.3 Modal de pasar
Se presenta como **hoja inferior (bottom sheet)** de iOS: esquinas superiores de 28 px, *grabber* arriba, fondo translúcido y fondo de la pantalla atenuado.
 
Debe:
- Explicar que pasar resta 1 punto y que el jugador debe tomar 1 shot de su bebida.
- Ofrecer dos botones: «Pasar» (confirma) y «Cancelar».
- Atrapar el foco mientras está abierta y devolverlo al botón «Paso» al cerrar.
 
En Ionic: `ion-modal` con `[breakpoints]="[0, 0.4]"` y `[initialBreakpoint]="0.4"`.
 
### 3.4 Futuras pantallas
- Editor de preguntas propias.
- Biblioteca de mazos.
- Configuración de categorías.
- Historial de partidas, solo si el usuario lo activa.
- Sala de juego en línea.
- Ajustes de privacidad y accesibilidad.
 
## 4. Comportamiento de cartas
 
La carta debe ser el elemento dominante de la pantalla.
 
Interacciones previstas:
- Revelar carta con transición breve (voltear o deslizar desde el mazo con resorte).
- Arrastrar o deslizar para descartar, si el gesto no interfiere con el scroll; la carta sigue el dedo y regresa con resorte si no se completa.
- Acción táctil explícita para responder o pasar.
- Animación de barajado al mezclar.
- Feedback visual al cambiar de jugador (el nombre se desliza o hace un breve fundido).
- Evitar animaciones largas que retrasen el ritmo del juego.
 
No depender únicamente de gestos: todas las acciones deben tener botones accesibles.
 
## 5. Diseño responsive
 
- Usar `viewport` correctamente (`viewport-fit=cover`).
- Diseñar primero para anchos de 320–430 px.
- Considerar áreas seguras del dispositivo (`env(safe-area-inset-*)`); en Ionic, `--ion-safe-area-top` y `--ion-safe-area-bottom`.
- Evitar que botones o texto queden debajo de barras del sistema.
- Mantener la carta dentro del alto visible, sin obligar a hacer scroll durante cada turno.
- En pantallas grandes, limitar el ancho de la mesa (≈ 480 px) y centrarla para conservar la sensación de baraja.
- Usar unidades flexibles (`rem`, `%`, `min()`, `max()`, `clamp()`) en vez de dimensiones rígidas generalizadas.
 
## 6. Accesibilidad
 
- Contraste suficiente entre texto y fondo (mínimo 4.5:1 para texto normal). Comprobar el rojo `--accent` sobre `--bg` en texto pequeño; para texto rojo de tamaño reducido usar un tono más claro o aumentar el peso.
- Tamaño legible; no usar tipografía diminuta para instrucciones importantes (mínimo 12 px, recomendado 15 px+).
- Botones con áreas táctiles cómodas, idealmente de 44 × 44 px o mayores.
- Estados de foco visibles para teclado (anillo `2px` en `--accent` con separación de `2px`).
- Etiquetas accesibles (`aria-label`) para botones con iconos.
- No comunicar intensidad únicamente mediante color: añadir texto («Suave», «Picante», «Extrema») o iconos/niveles (●○○, ●●○, ●●●).
- Respetar `prefers-reduced-motion`: sustituir movimientos por fundidos simples.
- Respetar el tamaño de texto del sistema (Dynamic Type): usar `rem`, nunca `px` fijos para texto.
- Mantener el orden de foco lógico en modales.
- Los mensajes de estado deben poder ser anunciados por tecnologías de asistencia (`aria-live="polite"`).
 
## 7. Estados que deben diseñarse
 
Toda pantalla interactiva debe contemplar:
- Estado inicial.
- Cargando (cuando existan operaciones remotas), con esqueletos suaves o `ion-spinner`.
- Vacío (sin jugadores, sin preguntas o sin mazos).
- Error (mensaje claro y acción de reintento).
- Éxito.
- Deshabilitado (botón con opacidad reducida y sin sombra; el botón «ME ATREVO» se habilita con al menos 2 jugadores).
- Modal abierto y cerrado.
- Sin conexión, cuando exista backend.
 
## 8. Reglas de UX
 
- Una acción principal por pantalla.
- No ocultar acciones esenciales detrás de gestos.
- Confirmar antes de abandonar una partida si se perderá progreso.
- No mostrar preguntas repetidas hasta agotar el mazo, salvo que el usuario reinicie.
- Al cambiar filtros, informar si el mazo quedó vacío y ofrecer una salida.
- Mantener el turno visible y claro.
- Evitar sonidos automáticos; sonido y vibración deben ser opcionales.
 
## 9. Guía de implementación (Ionic + Angular)
 
- Forzar el estilo de iOS en todas las plataformas para lograr el acabado suave:
```ts
provideIonicAngular({ mode: 'ios' })
```
- Definir los tokens como variables CSS en `src/theme/variables.scss` y mapearlos a las variables de Ionic (`--ion-background-color`, `--ion-text-color`, `--ion-color-primary`, etc.).
- Componentes recomendados: `ion-input`, `ion-select` (`interface="action-sheet"`), `ion-segment`, `ion-modal` (con breakpoints), `ion-button` (`shape="round"` si se opta por botón píldora), `ion-progress-bar`.
- Háptica con `@capacitor/haptics`, detrás de un ajuste que el usuario pueda desactivar.
- Animaciones de carta con la API de `AnimationController` de Ionic o CSS con `transform`/`opacity` (evitar animar `width`, `height` o `top`).
- Probar siempre en 320 px, 390 px y 430 px de ancho, además de con texto grande del sistema.
 
## 10. Cambios respecto a la versión anterior
 
- Fondo y superficies en grises cálidos oscuros (`#0E0E10` / `#1C1C1E`) en lugar de negro con bordes duros.
- Rojo más suave (`#FF453A`).
- Se eliminan las líneas divisorias gruesas; se usa espacio y agrupación.
- Radios más grandes (cartas 28 px, campos 14 px, botón 16 px) y sombras difusas en capas.
- Modal de pasar pasa a ser una hoja inferior estilo iOS.
- Tipografía de interfaz con fuente del sistema; la serif queda para titulares y cartas.
- Mínimo de 12 px para texto (las etiquetas diminutas del diseño original se amplían).
- Movimiento con resortes y háptica opcional.