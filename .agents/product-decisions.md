# Decisiones de producto de AMIVA (v1)

Fecha: 2026-12-12. Las tomó Claude por encargo de Moisés para poder avanzar; Moisés las puede cambiar.
Complementa `.agents/product-brief.md`: si algo choca con el brief, gana el brief.
El prototipo navegable está en el artifact "Prototipo de AMIVA" (https://claude.ai/artifact/UVxBcG6GB9n844ZiiPFH7k).

Cada decisión tiene el porqué. Las marcadas **(v1.1)** no bloquean el lanzamiento.

## Navegación

- **5 pestañas:** Inicio, Grupos, Comunidades, Actividad y AMIVA AI. Importar no es pestaña: entra por el menú Compartir de WhatsApp y por el **+** de Grupos.
  *Por qué:* una pestaña es para algo de todos los días; importar se hace una vez por grupo.
- **Avatar arriba a la derecha** en la pantalla principal de cada pestaña. Abre "Tú": cuenta, créditos, invitar, objetivos, novedades y ajustes. No va en pantallas internas.
  *Por qué:* desde cualquier pestaña puedes querer ver tu cuenta o invitar (patrón de la App Store).
- Dentro de un grupo: Resumen, Participación, Compromiso y Actividades. El **⋯** abre la configuración del grupo.

## Cuenta

- **Opcional.** Quien no tiene cuenta es **invitado**; quien se registra con un link o código es **referido**.
- **Bienvenida:** "Empezar" (entra sin cuenta) y "Ya tengo cuenta". Sin botones de Apple ni Google al inicio.
  *Por qué:* cada decisión antes de ver valor hace que la gente se vaya.
- La cuenta se ofrece en tres momentos: al terminar el primer análisis, al llegar al límite de AMIVA AI y al tocar Invitar (ahí es obligatoria). Si dijo "Ahora no", no se repite ese día.
- **Métodos:** Apple, Google y correo con código (sin contraseña). Si hay Google en iPhone, va Sign in with Apple, y la cuenta se puede borrar desde la app (reglas de las tiendas).
- **Qué guarda la cuenta en el servidor (punto 1):** solo cifras del grupo: nombre del grupo, rango de fechas, conteos, salud, semáforo agregado (38/11/7), eventos detectados y objetivos. **Nunca** datos de una persona concreta (quién se está apagando, ranking, notas) ni el texto de los chats.
  *Por qué:* lo de cada persona es dato personal de gente que no es usuaria de AMIVA ni aceptó nada (Ley 29733 en Perú, LGPD, GDPR). Así la cuenta no trata datos de terceros.
  *Consecuencia:* en un teléfono nuevo, la cuenta recupera el historial y los objetivos de tus grupos; el detalle por persona se recupera volviendo a importar el chat.
- **Exportar tus datos:** en Cuenta, "Descargar mis datos" (un archivo con lo guardado en la cuenta). Borrar la cuenta borra lo del servidor; lo del teléfono se queda.
- **Varios admins viendo el mismo grupo:** (v1.1).

## Créditos de AMIVA AI

- **1 pregunta = 1 crédito**, aunque la IA use varias herramientas.
- **5 al día sin cuenta, 10 al día con cuenta.** Se renuevan a medianoche.
  *Por qué:* un admin hace 3 o 4 preguntas por revisión; 10 alcanza para dos. Subir después es fácil, bajar no.
- **Bolsa aparte** con los créditos ganados: se usa cuando se acaba el cupo del día y **no vence**.
- **Referidos:** 15 para el referido al crear su cuenta. 15 para quien invitó cuando el referido **analiza su primer grupo**. Máximo 10 invitados premiados al mes. Un premio por teléfono (App Attest en iPhone, Play Integrity en Android).
- **Compartir en un estado no da créditos.** Se puede compartir una imagen con cifras del grupo, nunca nombres de personas, con el nombre del grupo opcional.
- Las sugerencias que AMIVA genera sola (objetivos al importar) **no gastan créditos** del usuario.
- **Los créditos no se compran.** La app es gratis.

## Objetivos y sugerencias

- Cada grupo tiene una **configuración** con valores por defecto: tipo (lo detecta la app), objetivos, quién eres tú, comunidad, aviso de actualización.
- **Objetivos:** AMIVA AI sugiere 2 o 3 a partir de las estadísticas del grupo, mostrando el dato medido que la respalda. El admin aprueba, ajusta o descarta, o escribe el suyo. Sin IA (sin permiso o sin internet) se muestran plantillas según el tipo de grupo.
- El avance se mide en cada análisis (ej. "3 de 4 semanas").
- **Sugerencias con datos** en el resumen: eventos propuestos que nadie confirmó, preguntas que se repiten. Cada una ofrece una acción (ej. "Armar un anuncio").

## Volver a importar (corridas) — punto 2

- Cada importación es una **corrida**: grupo, fecha, huella del archivo, rango de fechas, mensajes nuevos, foto de las estadísticas y versión del lector de chats.
- **v1: cada corrida analiza el archivo completo** (tarda segundos) y guarda su foto. De ahí salen el historial ("salud 71 → 78") y el "vs. análisis anterior".
  *Por qué:* WhatsApp siempre exporta todo el historial, así que leerlo completo no se puede evitar; analizarlo completo es simple y no falla con mensajes editados o del mismo minuto.
- **Mismo grupo:** si el nombre coincide y comparten la mayoría de las personas, la app pregunta "¿Es Padres 3.º B?". El admin confirma o lo crea como grupo nuevo.
- **Mismo archivo dos veces:** la huella lo detecta: "Ya tienes este análisis".
- **Corrida atómica:** si falla, se descarta entera y queda la anterior.
- **Deshacer la última importación:** desde el historial del grupo.
- **Antigüedad visible:** "Datos de hace 21 días" en el grupo. Aviso local a los 30 días si el admin lo activa.
- **(v1.1)** Unir mensajes entre corridas para conservar lo que WhatsApp recorta en chats muy largos, punto de unión por fecha de corte y recalcular solo lo nuevo.

## Medir sin rastrear — punto 3

- **La app no lleva SDK de analytics ni rastreadores.** La web tampoco.
- Se mide con lo que ya existe, sin datos extra: estadísticas de App Store Connect y Google Play Console (descargas, retención, fallos de quienes lo aceptaron en su sistema), y en el servidor de la cuenta: cuentas creadas, créditos usados y referidos.
  *Por qué:* "sin rastreo" es parte de la marca; esto alcanza para saber si la app crece.
- **(v1.1)** Si hace falta más, contadores anónimos sin identificador, contados en la política y con interruptor en Ajustes.

## Idioma — punto 4

- **La app sale en español e inglés** (interfaz traducida con los archivos de idioma de Flutter) y lee exportaciones de WhatsApp en los dos idiomas.
  *Por qué:* la web tiene inglés en `/`; quien llega por ahí no puede encontrar una app solo en español.
- Mientras la app no tenga inglés, la web en inglés lo avisa (ya está).

## Pantallas que se suman

- **Llegada desde WhatsApp:** al elegir AMIVA en Compartir, el archivo entra directo a la revisión. La guía explica que en iPhone AMIVA puede estar en "Más".
- **"¿Cuál eres tú?"** al terminar el primer análisis de un grupo: eliges tu nombre o "No estoy en este grupo". Sirve para no marcarte en riesgo.
- **Permiso de notificaciones de iOS:** solo cuando el admin activa un aviso (ej. "Avisarme si no lo actualizo"). Nunca en la bienvenida.
- **Notas por persona:** se mantienen las de la app actual. Etiquetas, (v1.1).
- **Historial del grupo:** lista de corridas con su salud y la opción de deshacer la última.
- **Búsqueda global:** (v1.1).

## Casos de datos

- **Chat enorme:** el análisis corre en segundo plano con progreso y botón Cancelar. Sin límite de tamaño.
- **Una persona con dos nombres o solo número:** el admin las une a mano ("Es la misma"), por grupo. Nunca se unen solas.
- **Menores:** AMIVA es para mayores de 18 (términos de uso). Se puede analizar cualquier grupo que la persona administre; no hay funciones pensadas para menores.

## Negocio

- **v1 gratis**, sin compras dentro de la app. Los créditos controlan el costo de la IA.
- Cuando el costo de la IA lo pida, el camino previsto es un plan para admins con muchos grupos (más créditos, varios admins). No se anuncia en la web hasta que exista.

## Lo que esto cambia en la web

- "Sin cuenta" pasa a "Sin cuenta obligatoria". La privacidad explica qué guarda la cuenta opcional.
- La FAQ suma cuenta y créditos de AMIVA AI.
- Las pantallas de la landing usan las 5 pestañas.
