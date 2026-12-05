# SIN CENSURA - Seguridad

## 1. Objetivo

Establecer los lineamientos de seguridad que deben seguirse durante el desarrollo de SIN CENSURA para proteger la información de los usuarios, prevenir vulnerabilidades y mantener la integridad de la aplicación.

La seguridad debe considerarse desde el diseño hasta la implementación y mantenimiento del sistema.

## 2. Protección de datos

- Solicitar únicamente la información necesaria para el funcionamiento de la aplicación.
- Evitar recopilar datos personales que no sean indispensables.
- No almacenar información sensible sin una justificación funcional.
- Proteger los datos almacenados localmente en el dispositivo.
- No exponer información personal en mensajes de error o registros.
- Informar al usuario sobre el uso y tratamiento de sus datos cuando corresponda.

## 3. Seguridad en Ionic y Angular

- Utilizar las funcionalidades de seguridad proporcionadas por Angular.
- Evitar el uso de `innerHTML` con contenido no confiable.
- No utilizar `bypassSecurityTrustHtml` sin una justificación y validación adecuadas.
- Validar los datos antes de procesarlos.
- Evitar insertar contenido proporcionado por usuarios directamente en la interfaz.
- Mantener actualizadas las dependencias de Ionic, Angular y TypeScript.
- No almacenar contraseñas, tokens o secretos directamente en el código fuente.

## 4. Autenticación y autorización

Si se implementa un sistema de cuentas de usuario:

- Utilizar mecanismos seguros de autenticación.
- Proteger las rutas y funcionalidades que requieran autorización.
- Verificar los permisos tanto en el frontend como en el backend.
- No considerar las restricciones visuales del frontend como un mecanismo de seguridad.
- Gestionar correctamente el cierre de sesión.
- Establecer mecanismos de expiración y renovación de sesiones cuando corresponda.

## 5. Comunicación con API REST

Cuando se integre una API REST:

- Utilizar HTTPS para todas las comunicaciones.
- Validar los datos recibidos y enviados.
- Gestionar adecuadamente los errores de comunicación.
- Evitar exponer información interna del servidor.
- Implementar controles de acceso en los endpoints.
- Aplicar límites de solicitudes cuando sea necesario.
- No confiar en los datos enviados desde el cliente.

## 6. Protección de la base de datos

Si se integra PostgreSQL:

- Utilizar consultas parametrizadas para prevenir inyecciones SQL.
- Evitar construir consultas mediante concatenación de cadenas.
- Restringir los permisos de acceso a la base de datos.
- No exponer credenciales de conexión en el frontend.
- Mantener copias de seguridad cuando exista información persistente.
- Validar las operaciones de lectura, escritura, actualización y eliminación.

## 7. Protección del contenido

Debido a que SIN CENSURA es una aplicación dirigida a mayores de 18 años:

- Establecer mecanismos adecuados para restringir el acceso a menores de edad.
- Identificar claramente el contenido destinado a adultos.
- Evitar publicar información personal o íntima de los participantes sin su consentimiento.
- No permitir que las respuestas o confesiones se compartan públicamente sin autorización.
- Proporcionar opciones para omitir preguntas o abandonar una ronda.
- Evitar que las mecánicas del juego obliguen a consumir bebidas alcohólicas o realizar actividades incómodas.

## 8. Privacidad y consentimiento

- Solicitar consentimiento antes de recopilar o compartir información personal.
- No utilizar las respuestas de los jugadores para otros fines sin informarles.
- Evitar almacenar confesiones o respuestas personales si no es necesario.
- Permitir que los usuarios conozcan qué información se conserva y cómo se utiliza.
- Definir políticas de eliminación de datos cuando se implemente almacenamiento persistente.

## 9. Manejo de errores y registros

- Evitar mostrar detalles técnicos internos al usuario.
- No registrar contraseñas, tokens ni información personal sensible.
- Mantener mensajes de error claros y controlados.
- Registrar únicamente información necesaria para detectar y solucionar problemas.
- Evitar almacenar preguntas o confesiones privadas en registros de depuración.

## 10. Dependencias y mantenimiento

- Mantener actualizadas las dependencias del proyecto.
- Revisar periódicamente las vulnerabilidades conocidas.
- Eliminar paquetes que ya no sean necesarios.
- Evitar utilizar librerías de fuentes desconocidas.
- Revisar los cambios antes de integrarlos a la rama principal.
- Realizar pruebas de seguridad durante el desarrollo.

## 11. Pruebas de seguridad

Se deberán realizar pruebas para identificar posibles vulnerabilidades, entre ellas:

- Validación de entradas.
- Prevención de inyección de código.
- Protección de rutas y recursos.
- Revisión del almacenamiento local.
- Verificación de comunicaciones seguras.
- Pruebas de autenticación y autorización, si se implementan.
- Revisión de dependencias vulnerables.

Como referencia, se podrán utilizar las recomendaciones de OWASP para aplicaciones web y móviles.

## 12. Responsabilidad de desarrollo

Todo desarrollador que participe en SIN CENSURA deberá:

- Seguir los lineamientos establecidos en este documento.
- Evitar introducir vulnerabilidades conocidas.
- Proteger las credenciales y configuraciones privadas.
- Revisar el código antes de integrarlo.
- Reportar posibles problemas de seguridad.
- Mantener actualizada la documentación relacionada con la seguridad.

## 13. Objetivo final

Garantizar que SIN CENSURA se desarrolle bajo principios de seguridad, privacidad y responsabilidad, protegiendo la información de los usuarios y reduciendo los riesgos asociados al uso de la aplicación.