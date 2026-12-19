// Copy de la home en inglés y español. Estructura y mensajes: .agents/product-brief.md
// Los nombres y números de los ejemplos son ficticios.
import type { Lang } from './index';

export interface HomeCopy {
    meta: { title: string; description: string };
    hero: { titleLead: string; titleMark: string; lead: string; trust: string[]; phoneLabel: string };
    problem: { title: string; lead: string; pains: { title: string; body: string }[]; quote: { text: string; who: string } };
    features: {
        id: string; title: string; lead: string; tabsLabel: string; phoneLabel: string;
        items: { id: string; title: string; verdict: string; body: string; points: string[] }[];
        seeAll?: { href: string; label: string };
    };
    how: { id: string; title: string; lead: string; caseTitle: string; caseBody: string; phoneLabel: string; note: string };
    ai: {
        id: string; title: string; lead: string; phoneLabel: string;
        points: { title: string; body: string }[];
        disclosure: { title: string; body: string };
    };
    privacy: {
        id: string; title: string; lead: string;
        local: { title: string; tag: string; items: string[] };
        cloud: { title: string; tag: string; items: string[] };
        group: string; more: { href: string; label: string };
    };
    useCases: { id: string; title: string; lead: string; items: { title: string; who: string; example: string }[] };
    cta: { id: string; title: string; lead: string; note: string; contact: string; contactSubject: string };
}

const en: HomeCopy = {
    meta: {
        title: 'AMIVA: community intelligence for WhatsApp groups',
        description: 'Community intelligence for WhatsApp groups. AMIVA analyzes exported chats on your phone to show participation, engagement, activities and community health, with an optional AI assistant. iPhone and Android; an account is optional.',
    },
    hero: {
        titleLead: 'Community intelligence for',
        titleMark: 'WhatsApp groups.',
        lead: 'See who participates, what’s planned, and who went quiet, using a chat export on your phone.',
        trust: ['Analyze a WhatsApp export', 'Account optional', 'Analytics run on your phone'],
        phoneLabel: 'AMIVA on an iPhone showing the Activity feed with an event found in a fictional WhatsApp group export.',
    },
    problem: {
        title: 'In a 200-person group, the message that matters scrolls away in an hour.',
        lead: 'Important activities, member participation and changes in engagement get buried in everyday conversations. AMIVA helps you see the bigger picture without reading every message.',
        pains: [
            { title: 'Members drift away quietly', body: 'Someone who always showed up stops writing. By the time you notice, they have left the group.' },
            { title: 'Events get buried', body: 'Dates, meetings and commitments scroll away under stickers and voice notes.' },
            { title: 'The same questions come back', body: 'Where, what time, how much. You answer, it gets lost, and someone asks again.' },
            { title: 'Many groups, no overall view', body: 'Each group lives in its own chat. Nothing tells you how the whole community is doing.' },
        ],
        quote: {
            text: 'What takes most of my time is reminding people of things that are supposedly already clear to everyone, and the last-minute management.',
            who: 'Admin of a football group of about 200 people, interviewed while designing AMIVA (translated from Spanish)',
        },
    },
    features: {
        id: 'features',
        title: 'Six questions AMIVA answers about each group.',
        lead: 'Each screen answers a concrete question with a name, a number or a date, and every finding links back to the message it came from.',
        tabsLabel: 'Features',
        seeAll: { href: '/features', label: 'See everything it measures' },
        phoneLabel: 'AMIVA screens for each feature, with fictional data.',
        items: [
            { id: 'participation', title: 'Participation', verdict: 'Ana starts 4 out of 10 conversations.', body: 'Understand who participates and how: messages, who starts conversations, who gets mentioned and how fast people reply.', points: ['Member directory and ranking', 'Who starts and who replies', 'Each person’s trend over time'] },
            { id: 'engagement', title: 'Engagement', verdict: 'Juan hasn’t written in 21 days.', body: 'See whose participation is declining. Active: wrote in the last 14 days. At risk: 15 to 30 days. Inactive: longer. AMIVA measures observable message activity over time.', points: ['Status for each person', 'Silence alerts', 'Compare any two periods'] },
            { id: 'activities', title: 'Activities', verdict: 'Parents’ meeting on Thursday: 18 confirmed.', body: 'A timeline of what the group organized: events marked as proposed, confirmed or past, who confirmed, announcements, commitments, recurring topics and the questions that keep coming back. Read from the text: check before acting.', points: ['Proposed, confirmed or past', 'Announcements and commitments', 'Topics and recurring questions'] },
            { id: 'health', title: 'Community health', verdict: 'Health 78 out of 100, up 4.', body: 'A 0–100 score built from how many people are active, how many went quiet and how much each person takes part. Plus activity by day and hour, and goals for what the group is for, with AMIVA AI suggesting the first ones.', points: ['Score you can explain', 'Goals for each group', 'History of every analysis'] },
            { id: 'multi', title: 'Multiple communities', verdict: 'Rosa moved from one group to another.', body: 'Analyze several groups and see each person across all of them: where they are active and where they went quiet.', points: ['One person across groups', 'Moves between groups', 'Group-by-group comparison'] },
            { id: 'assistant', title: 'AI assistant', verdict: '“Why did participation drop this month?”', body: 'Ask in plain language or start from a tool: summarize a group, explain a drop in participation, compare groups, get recommendations or a report for your board. Answers keep what was measured apart from what the AI interprets.', points: ['Summaries, comparisons and reports', 'Evidence apart from interpretation', 'Cloud AI, only with your permission'] },
        ],
    },
    how: {
        id: 'how-it-works',
        title: 'See what AMIVA finds in a group export.',
        lead: 'AMIVA reads the WhatsApp chat export on your phone and organizes dates, confirmations and recurring topics into a reviewable timeline.',
        caseTitle: 'A group’s plans, in one timeline',
        caseBody: 'Events are marked as proposed, confirmed or past. Check the source messages before sharing details or acting on an item.',
        phoneLabel: 'Illustrative AMIVA events screen showing a group timeline with proposals and confirmations.',
        note: 'Your group keeps using WhatsApp as usual. An account is optional.',
    },
    ai: {
        id: 'ai',
        title: 'Ask why participation dropped and see the numbers behind the answer.',
        lead: 'Explore participation, investigate trends and understand what’s happening through natural-language questions.',
        phoneLabel: 'AMIVA AI on an iPhone: a question about why participation dropped, answered with measured data, an interpretation and a suggestion.',
        points: [
            { title: 'Grounded in your groups', body: 'Answers start from what AMIVA measured: dates and numbers from your analysis.' },
            { title: 'Evidence apart from interpretation', body: 'Each answer shows what is data, what is the AI’s reading and what is a suggestion.' },
            { title: 'It can be wrong', body: 'Each answer is marked as AI-generated. Check it before sharing it or acting on it.' },
        ],
        disclosure: {
            title: 'How AMIVA AI works',
            body: 'AMIVA AI needs internet and uses an external AI provider. It asks for your permission the first time. With consent, it sends your question and analysis statistics with names replaced by aliases. Core analytics stay on your phone.',
        },
    },
    privacy: {
        id: 'privacy',
        title: 'What stays on your phone, and what AMIVA AI sends.',
        lead: 'You know at all times what stays on your phone and what is sent to answer a question.',
        local: {
            title: 'On your phone',
            tag: 'Always',
            items: [
                'The chat is analyzed on the device.',
                'Conversation histories stay on your phone during analytics.',
                'Analytics work in airplane mode.',
                'An optional account backs up group-level figures; individual data stays on your phone.',
                'Delete an analysis and it’s gone.',
            ],
        },
        cloud: {
            title: 'When you ask AMIVA AI',
            tag: 'Optional',
            items: [
                'It needs an internet connection.',
                'With your permission, AMIVA AI sends your question and aliased analysis statistics to an external AI provider.',
                'Chat messages stay on your phone.',
                'You can always tell when a feature uses the cloud.',
            ],
        },
        group: 'AMIVA reads the export you choose while your group keeps using WhatsApp as usual.',
        more: { href: '/privacy', label: 'Read the privacy policy' },
    },
    useCases: {
        id: 'use-cases',
        title: 'What AMIVA shows in five kinds of groups.',
        lead: 'What AMIVA would show you in each one, with fictional data.',
        items: [
            { title: 'Sports teams', who: 'Amateur teams, volleyball, clubs and recreational groups.', example: 'Saturday’s list filled up in 2 h 14 min.' },
            { title: 'School communities', who: 'Parent groups, class reps and academies.', example: 'They asked 7 times what time the school play starts.' },
            { title: 'Neighborhood groups', who: 'Associations, buildings and local initiatives.', example: '6 questions this month about when the maintenance fee is due.' },
            { title: 'Clubs and associations', who: 'Professional groups and interest-based communities.', example: 'The group is most active on Tuesdays at 9 a.m.' },
            { title: 'Volunteer organizations', who: 'Nonprofits and volunteer networks.', example: 'Lucía was one of the most active and hasn’t written in 34 days.' },
        ],
    },
    cta: {
        id: 'download',
        title: 'Find out who went quiet in your group this month.',
        lead: 'Get a clearer picture of participation, engagement and everything happening in your WhatsApp groups.',
        note: 'For iPhone and Android, in English and Spanish.',
        contact: 'Questions? Write to us',
        contactSubject: 'Question about AMIVA',
    },
};

const es: HomeCopy = {
    meta: {
        title: 'AMIVA: inteligencia comunitaria para grupos de WhatsApp',
        description: 'Inteligencia comunitaria para grupos de WhatsApp. AMIVA analiza en tu teléfono las exportaciones para mostrar participación, compromiso, actividades y salud de la comunidad, con un asistente de IA opcional. iPhone y Android; la cuenta es opcional.',
    },
    hero: {
        titleLead: 'Inteligencia comunitaria para',
        titleMark: 'grupos de WhatsApp.',
        lead: 'Mira quién participa, qué se organiza y quién dejó de escribir, desde una exportación que analizas en tu teléfono.',
        trust: ['Analiza una exportación de WhatsApp', 'Cuenta opcional', 'Analítica en tu teléfono'],
        phoneLabel: 'AMIVA en un iPhone mostrando Actividad, con un evento detectado en la exportación de un grupo ficticio de WhatsApp.',
    },
    problem: {
        title: 'En un grupo de 200, el mensaje importante se pierde en una hora.',
        lead: 'Las actividades importantes, la participación y los cambios de compromiso quedan enterrados en la conversación de todos los días. AMIVA te muestra el panorama sin leer cada mensaje.',
        pains: [
            { title: 'La gente se aleja en silencio', body: 'Alguien que siempre estaba deja de escribir. Cuando lo notas, ya se salió del grupo.' },
            { title: 'Los eventos se pierden', body: 'Fechas, reuniones y compromisos quedan enterrados bajo stickers y audios.' },
            { title: 'Las mismas preguntas vuelven', body: 'Dónde, a qué hora, cuánto. Respondes, se pierde y alguien vuelve a preguntar.' },
            { title: 'Muchos grupos, ninguna vista general', body: 'Cada grupo vive en su chat. Nada te dice cómo está la comunidad completa.' },
        ],
        quote: {
            text: 'Lo que más tiempo me quita son los recordatorios de lo que se supone ya está claro para todos, y la gestión de última hora.',
            who: 'Admin de un grupo de fútbol de unas 200 personas, en una entrevista para diseñar AMIVA',
        },
    },
    features: {
        id: 'funciones',
        title: 'Seis preguntas que AMIVA responde de cada grupo.',
        lead: 'Cada pantalla responde una pregunta concreta con un nombre, un número o una fecha, y cada hallazgo te lleva al mensaje del que salió.',
        tabsLabel: 'Funciones',
        phoneLabel: 'Pantallas de AMIVA para cada función, con datos ficticios.',
        items: [
            { id: 'participation', title: 'Participación', verdict: 'Ana inicia 4 de cada 10 conversaciones.', body: 'Entiende quién participa y cómo: mensajes, quién arranca las conversaciones, a quién mencionan y cuánto tardan en responder.', points: ['Directorio y ranking de miembros', 'Quién arranca y quién responde', 'La tendencia de cada persona'] },
            { id: 'engagement', title: 'Compromiso', verdict: 'Juan no escribe hace 21 días.', body: 'Ve quién está participando menos. Activo: escribió en los últimos 14 días. En riesgo: de 15 a 30 días. Inactivo: más tiempo. AMIVA mide la actividad observable de mensajes a lo largo del tiempo.', points: ['Estado de cada persona', 'Alertas de silencio', 'Compara dos períodos'] },
            { id: 'activities', title: 'Actividades', verdict: 'Reunión de padres el jueves: 18 confirmaron.', body: 'Una línea de tiempo de lo que organizó el grupo: eventos marcados como propuestos, confirmados o pasados, quién confirmó, anuncios, compromisos, temas y las preguntas que siempre vuelven. Leído del texto: revísalo antes de actuar.', points: ['Propuesto, confirmado o pasado', 'Anuncios y compromisos', 'Temas y preguntas que se repiten'] },
            { id: 'health', title: 'Salud de la comunidad', verdict: 'Salud 78 de 100, sube 4.', body: 'Un puntaje de 0 a 100 que sale de cuántos están activos, cuántos se quedaron callados y cuánto participa cada uno. Además, la actividad por día y hora, y objetivos para lo que el grupo busca, con los primeros sugeridos por AMIVA AI.', points: ['Puntaje que se puede explicar', 'Objetivos por grupo', 'Historial de cada análisis'] },
            { id: 'multi', title: 'Varias comunidades', verdict: 'Rosa se pasó de un grupo a otro.', body: 'Analiza varios grupos y ve a cada persona en todos ellos: dónde está activa y dónde se quedó callada.', points: ['Una persona en todos tus grupos', 'Quién se mudó de grupo', 'Comparación grupo por grupo'] },
            { id: 'assistant', title: 'Asistente de IA', verdict: '“¿Por qué bajó la participación este mes?”', body: 'Pregunta en lenguaje natural o parte de una herramienta: resume un grupo, explica una caída de participación, compara grupos, pide recomendaciones o un informe para la directiva. Las respuestas separan lo medido de lo que interpreta la IA.', points: ['Resúmenes, comparaciones e informes', 'Evidencia separada de la interpretación', 'IA en la nube, solo con tu permiso'] },
        ],
        seeAll: { href: '/es/features', label: 'Ver todo lo que calcula' },
    },
    how: {
        id: 'como-funciona',
        title: 'Mira qué encuentra AMIVA en una exportación.',
        lead: 'AMIVA lee la exportación del chat en tu teléfono y organiza fechas, confirmaciones y temas recurrentes en una línea de tiempo que puedes revisar.',
        caseTitle: 'Los planes del grupo, en una línea de tiempo',
        caseBody: 'Los eventos aparecen como propuestos, confirmados o pasados. Revisa los mensajes de origen antes de compartir detalles o actuar.',
        phoneLabel: 'Pantalla ilustrativa de actividades de AMIVA con una línea de tiempo y confirmaciones.',
        note: 'Tu grupo sigue usando WhatsApp como siempre. La cuenta es opcional.',
    },
    ai: {
        id: 'ia',
        title: 'Pregunta por qué bajó la participación y mira los números detrás.',
        lead: 'Explora la participación, investiga tendencias y entiende qué está pasando con preguntas en lenguaje natural.',
        phoneLabel: 'AMIVA AI en un iPhone: una pregunta sobre por qué bajó la participación, respondida con datos medidos, una interpretación y una sugerencia.',
        points: [
            { title: 'Parte de tus grupos', body: 'Las respuestas arrancan de lo que AMIVA midió: fechas y números de tu análisis.' },
            { title: 'Evidencia separada de la interpretación', body: 'Cada respuesta muestra qué es dato, qué es lectura de la IA y qué es una sugerencia.' },
            { title: 'Puede equivocarse', body: 'Cada respuesta va marcada como generada con IA. Revísala antes de compartirla o actuar.' },
        ],
        disclosure: {
            title: 'Cómo funciona AMIVA AI',
            body: 'AMIVA AI necesita internet y usa un proveedor externo de IA. Te pide permiso la primera vez. Con tu permiso, envía tu pregunta y estadísticas del análisis con los nombres cambiados por alias. La analítica principal sigue en tu teléfono.',
        },
    },
    privacy: {
        id: 'privacidad',
        title: 'Qué se queda en tu teléfono y qué envía AMIVA AI.',
        lead: 'Sabes en todo momento qué se queda en tu teléfono y qué se envía para responder una pregunta.',
        local: {
            title: 'En tu teléfono',
            tag: 'Siempre',
            items: [
                'El chat se analiza en el dispositivo.',
                'El historial de conversación permanece en tu teléfono durante la analítica.',
                'La analítica funciona en modo avión.',
                'La cuenta es opcional y respalda solo cifras del grupo; los datos individuales se quedan en tu teléfono.',
                'Borras un análisis y se va.',
            ],
        },
        cloud: {
            title: 'Cuando le preguntas a AMIVA AI',
            tag: 'Opcional',
            items: [
                'Necesita conexión a internet.',
                'Con tu permiso, AMIVA AI envía tu pregunta y estadísticas del análisis con los nombres cambiados por alias a un proveedor externo.',
                'Los mensajes del chat permanecen en tu teléfono.',
                'Siempre sabes cuándo una función usa la nube.',
            ],
        },
        group: 'AMIVA lee la exportación que eliges mientras tu grupo sigue usando WhatsApp como siempre.',
        more: { href: '/es/privacidad', label: 'Lee la política de privacidad' },
    },
    useCases: {
        id: 'comunidades',
        title: 'Qué muestra AMIVA en cinco tipos de grupos.',
        lead: 'Lo que AMIVA te mostraría en cada una, con datos ficticios.',
        items: [
            { title: 'Equipos deportivos', who: 'Equipos amateur, vóley, clubes y grupos recreativos.', example: 'La lista del sábado se llenó en 2 h 14 min.' },
            { title: 'Comunidades escolares', who: 'Padres, delegados y academias.', example: 'Preguntaron 7 veces a qué hora es la actuación.' },
            { title: 'Vecinos', who: 'Juntas, edificios e iniciativas del barrio.', example: '6 preguntas este mes sobre cuándo se paga el mantenimiento.' },
            { title: 'Clubes y asociaciones', who: 'Grupos profesionales y comunidades de interés.', example: 'El grupo se mueve los martes a las 9 a. m.' },
            { title: 'Voluntariado', who: 'ONG y redes de voluntarios.', example: 'Lucía era de las más activas y no escribe hace 34 días.' },
        ],
    },
    cta: {
        id: 'descargar',
        title: 'Descubre quién dejó de escribir en tu grupo este mes.',
        lead: 'Ten una imagen más clara de la participación, el compromiso y todo lo que pasa en tus grupos de WhatsApp.',
        note: 'Para iPhone y Android, en español e inglés.',
        contact: '¿Dudas? Escríbenos',
        contactSubject: 'Duda sobre AMIVA',
    },
};

export const home: Record<Lang, HomeCopy> = { en, es };
