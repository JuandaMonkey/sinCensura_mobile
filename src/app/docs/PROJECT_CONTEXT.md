# SIN CENSURA - Contexto del proyecto

## 1. Descripción

**SIN CENSURA** es un juego social de preguntas para adultos (+18), diseñado para reuniones presenciales de amigos o parejas. La experiencia gira alrededor de una baraja digital: una persona toma el turno, se revela una carta y el grupo responde, decide pasar o aplica una penalización alternativa.

El producto debe sentirse como una baraja física provocadora, no como un formulario o una aplicación genérica de preguntas.

## 2. Estado actual

La primera versión es un prototipo web estático y local construido con:

- HTML para estructura y contenido.
- CSS para diseño visual, animaciones y adaptación a móviles.
- JavaScript vanilla para la lógica de turnos, baraja, preguntas, intensidad y penalizaciones.
- Datos de preguntas definidos temporalmente en un arreglo JavaScript.

No existe actualmente:
- Backend.
- Base de datos.
- Registro de usuarios.
- Sincronización entre dispositivos.
- Multijugador en línea.
- Sistema real de cuentas, pagos o contenido descargable.

La versión actual debe poder ejecutarse localmente abriendo `index.html` o usando Live Server. Los archivos `index.html`, `style.css` y `script.js` deben permanecer enlazados correctamente.

## 3. Público y clasificación

- Público previsto: personas adultas de 18 años o más.
- Uso principal: reuniones presenciales.
- No se debe presentar como una aplicación dirigida a menores.
- El contenido puede incluir preguntas íntimas, sexuales, incómodas, de humor negro y dilemas personales.

## 4. Mecánica principal

1. El usuario configura los nombres de los participantes.
2. Se selecciona una intensidad o se permite mezclar todas.
3. Se crea o mezcla una baraja de preguntas.
4. La aplicación indica quién tiene el turno.
5. Se muestra una carta con categoría, pregunta e intensidad.
6. El jugador responde o elige pasar.
7. Si pasa, pierde un punto y toma un shot de su bebida.
8. La aplicación avanza al siguiente jugador y revela otra carta.
9. Al agotarse el mazo, se vuelve a mezclar o se informa al grupo y se inicia una nueva ronda.

## 5. Categorías iniciales

Las categorías pueden evolucionar, pero la propuesta inicial contempla:

- ¿Qué prefieres?
- Confiesa.
- Sin vergüenza.
- Morbo.
- Nunca nunca.
- Shot o respuesta.
- Decisiones / cartas especiales.

Cada carta debería almacenar al menos: identificador, categoría, texto de la pregunta, instrucción breve, nivel de intensidad y estado de publicación.

## 6. Objetivos del producto

### Corto plazo
- Convertir el prototipo en una experiencia móvil fluida.
- Mejorar el efecto de barajar, revelar y descartar cartas.
- Ampliar y revisar el banco de preguntas.
- Corregir errores de turnos, filtros y reinicio de partida.
- Separar los datos de preguntas de la lógica de interfaz.

### Mediano plazo
- Guardar preferencias y mazos personalizados localmente.
- Permitir crear, editar, importar y exportar preguntas.
- Añadir estadísticas locales opcionales, sin almacenar respuestas íntimas por defecto.
- Preparar una API y una base de datos para administrar contenido.

### Largo plazo
- Sincronización de contenido y expansiones.
- Salas privadas en línea con código de invitación.
- Multijugador desde distintos teléfonos.
- Panel administrativo para gestionar categorías, preguntas y versiones de contenido.
- Posible monetización mediante expansiones, siempre con transparencia y sin bloquear funciones básicas esenciales.

## 7. Principios no negociables

- La experiencia debe ser mobile-first.
- La baraja es el centro visual y funcional.
- No obligar a responder preguntas.
- No almacenar respuestas personales sensibles por defecto.
- No introducir backend o dependencias complejas antes de necesitarlos.
- Mantener la identidad gráfica punk/editorial de la referencia visual.
- Priorizar claridad, accesibilidad, rendimiento y seguridad.