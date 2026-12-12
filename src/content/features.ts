// Catálogo completo de lo que calcula la app. Fuente: .agents/product-marketing.md (tabla de afirmaciones).
export const featureGroups = [
    { id: 'participacion', icon: 'users', title: 'Participación', lead: 'Quién sostiene la conversación y quién no.', items: [
        ['Ranking de participación', 'Mensajes, palabras y porcentaje del total por persona.'],
        ['Clasificación de actividad', 'Activo, activo en eventos, esporádico, observador silencioso o inactivo.'],
        ['Quién inicia conversaciones', 'Quién escribe primero después de un silencio.'],
        ['Menciones', 'Quién menciona a quién y con qué frecuencia.'],
        ['Tiempo de respuesta', 'Cuánto tarda cada persona en contestar, en promedio.'],
        ['Mensajes eliminados y editados', 'Conteo por persona.'],
    ] },
    { id: 'salud', icon: 'pulse', title: 'Salud del grupo', lead: 'Si el grupo está vivo y a quién estás perdiendo.', items: [
        ['Puntaje de salud', 'Un número de 0 a 100 basado en participación y actividad.'],
        ['Semáforo', 'Verde activos, amarillo en riesgo, rojo inactivos.'],
        ['Alertas de silencio', 'Personas que participaban y dejaron de escribir.'],
        ['Quienes dejaron de escribir', 'Personas que participaban y ya no escriben, para que decidas qué hacer. AMIVA ve quién escribe, no quién lee.'],
        ['Tendencia', 'Si la actividad del grupo sube o baja.'],
        ['Sentimiento', 'Tono general: positivo, negativo o neutral.'],
    ] },
    { id: 'tiempo', icon: 'clock', title: 'Actividad en el tiempo', lead: 'Cuándo se mueve el grupo.', items: [
        ['Mapa de calor hora × día', 'Los momentos de la semana con más mensajes.'],
        ['Mensajes por fecha', 'La historia del grupo en un gráfico.'],
        ['Día y hora pico', 'Cuándo conviene mandar lo importante.'],
        ['Racha más larga', 'Días seguidos con actividad.'],
    ] },
    { id: 'eventos', icon: 'calendar', title: 'Eventos y organización', lead: 'Lo que se organiza en el chat.', items: [
        ['Detección de eventos', 'Convocatorias con fecha u hora y sus respuestas.'],
        ['Confirmaciones', 'Quién dijo que va y quién dijo que no.'],
        ['Patrones de recordatorios', 'A quién hay que mencionar seguido para que responda.'],
        ['Preguntas frecuentes', 'Lo que el grupo pregunta una y otra vez.'],
    ] },
    { id: 'deportes', icon: 'ball', title: 'Grupos deportivos', lead: 'Fútbol, vóley, básquet y tenis.', items: [
        ['Detección automática', 'Reconoce si el grupo organiza partidos.'],
        ['Listas y cupos', 'Lee las listas numeradas que se arman en el chat.'],
        ['Tiempo de llenado', 'Cuánto tarda en completarse cada convocatoria.'],
        ['Tasa de llenado', 'Qué porcentaje de los partidos llega al cupo.'],
        ['Asistencia por persona', 'En cuántas listas aparece cada uno.'],
    ] },
    { id: 'contenido', icon: 'smile', title: 'Contenido', lead: 'De qué y cómo se habla.', items: [
        ['Emojis más usados', 'En el grupo y por persona.'],
        ['Palabras frecuentes y nube de palabras', 'Sin contar palabras comunes.'],
        ['Enlaces compartidos', 'Por tipo: YouTube, Instagram, TikTok, Spotify y otros.'],
        ['Archivos compartidos', 'Cuántas fotos, audios y documentos se mandaron.'],
    ] },
    { id: 'tu-archivo', icon: 'history', title: 'Tu archivo de grupos', lead: 'Para seguir a tus grupos en el tiempo.', items: [
        ['Historial y comparación', 'Reimporta un grupo y compara con el análisis anterior.'],
        ['Notas por miembro', 'Recordatorios sobre una persona, guardados en tu teléfono.'],
        ['Búsqueda', 'Encuentra mensajes por texto.'],
        ['Miembro en varios grupos', 'Cómo participa la misma persona en cada grupo.'],
        ['Exportar PDF y CSV', 'Para la directiva o para una hoja de cálculo.'],
        ['Modo claro y oscuro', 'Como prefieras.'],
    ] },
    { id: 'ia', icon: 'message', title: 'AMIVA AI', lead: 'Preguntas sobre tus comunidades, con la evidencia a la vista. Opcional, usa la nube.', items: [
        ['Preguntas en lenguaje natural', 'Sobre participación, compromiso, actividades o salud.'],
        ['Evidencia separada de la interpretación', 'Cada respuesta distingue lo medido, la lectura de la IA y las sugerencias.'],
        ['Resúmenes y comparaciones', 'De un grupo o entre varios grupos.'],
        ['Transparencia', 'Pide permiso, necesita internet y envía estadísticas con los nombres cambiados por alias. Tus mensajes no se envían.'],
    ] },
] as const;

// English version of the catalog. Same ids and order as `featureGroups`.
export const featureGroupsEn = [
    { id: 'participation', icon: 'users', title: 'Participation', lead: 'Who keeps the conversation going, and who doesn’t.', items: [
        ['Participation ranking', 'Messages, words and share of the total for each person.'],
        ['Activity type', 'Active, active at events, occasional, silent observer or inactive.'],
        ['Who starts conversations', 'Who writes first after a quiet stretch.'],
        ['Mentions', 'Who mentions whom, and how often.'],
        ['Response time', 'How long each person takes to reply, on average.'],
        ['Deleted and edited messages', 'Count for each person.'],
    ] },
    { id: 'health', icon: 'pulse', title: 'Group health', lead: 'Whether the group is alive, and who you’re losing.', items: [
        ['Health score', 'A number from 0 to 100 based on participation and activity.'],
        ['Status', 'Green active, amber at risk, red inactive.'],
        ['Silence alerts', 'People who used to take part and stopped writing.'],
        ['Who stopped writing', 'People who used to take part and no longer write, so you can decide what to do. AMIVA sees who writes, not who reads.'],
        ['Trend', 'Whether the group’s activity is going up or down.'],
        ['Sentiment', 'Overall tone: positive, negative or neutral.'],
    ] },
    { id: 'time', icon: 'clock', title: 'Activity over time', lead: 'When the group comes alive.', items: [
        ['Hour × day heatmap', 'The times of the week with the most messages.'],
        ['Messages by date', 'The group’s story in one chart.'],
        ['Peak day and hour', 'When to post what matters.'],
        ['Longest streak', 'Consecutive days with activity.'],
    ] },
    { id: 'events', icon: 'calendar', title: 'Events and organizing', lead: 'What gets organized in the chat.', items: [
        ['Event detection', 'Calls with a date or time, and the replies to them.'],
        ['Confirmations', 'Who said they’re coming and who said no.'],
        ['Reminder patterns', 'Who you have to mention again and again to get a reply.'],
        ['Recurring questions', 'What the group asks over and over.'],
    ] },
    { id: 'sports', icon: 'ball', title: 'Sports groups', lead: 'Football, volleyball, basketball and tennis.', items: [
        ['Automatic detection', 'Recognizes when a group organizes games.'],
        ['Lists and spots', 'Reads the numbered sign-up lists people build in the chat.'],
        ['Time to fill', 'How long each call takes to fill up.'],
        ['Fill rate', 'What share of games reach the limit.'],
        ['Attendance per person', 'How many lists each person signs up for.'],
    ] },
    { id: 'content', icon: 'smile', title: 'Content', lead: 'What people talk about, and how.', items: [
        ['Top emojis', 'For the group and for each person.'],
        ['Frequent words and word cloud', 'Leaving out common words.'],
        ['Shared links', 'By type: YouTube, Instagram, TikTok, Spotify and more.'],
        ['Shared files', 'How many photos, audios and documents were sent.'],
    ] },
    { id: 'your-groups', icon: 'history', title: 'Your group archive', lead: 'To follow your groups over time.', items: [
        ['History and comparison', 'Import a group again and compare it with the previous analysis.'],
        ['Notes on members', 'Reminders about a person, stored on your phone.'],
        ['Search', 'Find messages by text.'],
        ['Member across groups', 'How the same person takes part in each group.'],
        ['Export PDF and CSV', 'For your board or a spreadsheet.'],
        ['Light and dark mode', 'Your choice.'],
    ] },
    { id: 'ai', icon: 'message', title: 'AMIVA AI', lead: 'Questions about your communities, with the evidence in view. Optional, uses the cloud.', items: [
        ['Plain-language questions', 'About participation, engagement, activities or health.'],
        ['Evidence apart from interpretation', 'Each answer separates what was measured, the AI’s reading and its suggestions.'],
        ['Summaries and comparisons', 'For one group or across several.'],
        ['Transparency', 'Asks for permission, needs internet and sends statistics with names replaced by aliases. Your messages are not sent.'],
    ] },
] as const;
