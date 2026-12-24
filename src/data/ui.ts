// Textos de la interfaz en los dos idiomas. TypeScript exige que ambos tengan las mismas claves.
const es = {
  skip: 'Saltar al contenido', loading: 'Cargando', homeLabel: 'inicio', navLabel: 'Principal',
  work: 'Trabajo', aboutLink: 'Sobre mí', talk: 'Hablemos', switchTo: 'EN', switchLabel: 'Read this site in English',
  homeTitle: 'e IA', caseOf: 'Caso de', notFoundTitle: 'Página no encontrada', notFoundDesc: 'Esta página no existe. Vuelve al inicio.',
  heroLabel: 'Presentación', heroRole: 'Automatizo tareas operativas con Python, APIs REST y modelos de lenguaje, y mido el resultado en horas devueltas.', heroCue: 'Baja: el día corre contigo',
  lead: 'Se dice que Josué detuvo el sol. Yo me conformo con detener el reloj de quien repite la misma tarea cada día.',
  bio: 'Desarrollo aplicaciones completas, de la base de datos a la interfaz, y rediseño procesos manuales para que corran solos. Lo que automatizo con código queda pensado para replicarse en Make, n8n o Zapier.',
  workTitle: 'Mediodía detenido', heldA: 'El sol lleva', heldB: 'parado mientras miras. Cada caso empieza con un problema de trabajo y termina con algo más fácil de hacer.',
  filterLabel: 'Filtrar casos por categoría', one: 'caso', many: 'casos',
  methodTitle: 'Cómo automatizo', servicesTitle: 'En qué puedo ayudarte', pathTitle: 'Trayectoria',
  studyTitle: 'Estudios', education: 'Formación', certifications: 'Certificaciones', languages: 'Idiomas', processCta: 'Hablemos de tu proceso',
  where: 'Dónde', kind: 'Tipo', role: 'Mi papel', tools: 'Herramientas', coverOf: 'Portada tipográfica de', flowLabel: 'De dónde a dónde', flow: ['Antes', 'Puente', 'Después'], demo: 'Probar la demo', next: 'Siguiente caso',
  footerTitle: 'Hablemos.', footerLead: 'Cuéntame qué tarea repite tu equipo todos los días. Te respondo con una forma de medirla y de quitársela de encima.',
  waText: 'Hola Josué, vi tu portafolio y quiero hablar de un proceso que hoy se hace a mano.', newTab: 'se abre en una pestaña nueva',
  formLabel: 'Formulario de contacto', name: 'Nombre', email: 'Correo', message: '¿Qué tarea quieres quitarte de encima?', sending: 'Enviando…', send: 'Enviar mensaje',
  subject: 'Contacto desde el portafolio', received: 'Recibido. Te respondo pronto.', opened: 'Tu programa de correo debería abrirse con el mensaje listo. ¿No se abrió?', viaWa: 'Envíalo por WhatsApp', failed: 'No se pudo enviar. ¿Lo intentas por otra vía?',
  profiles: 'Perfiles profesionales', cv: 'Descargar CV', cvLabel: 'Descargar CV en PDF', madeWith: 'hecho a mano con React y GSAP.', top: 'Volver al amanecer',
};
export type Ui = typeof es;
const en: Ui = {
  skip: 'Skip to content', loading: 'Loading', homeLabel: 'home', navLabel: 'Main',
  work: 'Work', aboutLink: 'About', talk: 'Let’s talk', switchTo: 'ES', switchLabel: 'Leer este sitio en español',
  homeTitle: 'and AI', caseOf: 'Case study by', notFoundTitle: 'Page not found', notFoundDesc: 'This page does not exist. Go back home.',
  heroLabel: 'Introduction', heroRole: 'I automate operational tasks with Python, REST APIs and language models, and measure the result in hours given back.', heroCue: 'Scroll: the day moves with you',
  lead: 'They say Joshua stopped the sun. I settle for stopping the clock of whoever repeats the same task every day.',
  bio: 'I build complete applications, from the database to the interface, and redesign manual processes so they run on their own. What I automate with code is designed to be replicated in Make, n8n or Zapier.',
  workTitle: 'Noon on hold', heldA: 'The sun has been still for', heldB: 'while you look. Each case starts with a problem at work and ends with something that is easier to do.',
  filterLabel: 'Filter cases by category', one: 'case', many: 'cases',
  methodTitle: 'How I automate', servicesTitle: 'How I can help', pathTitle: 'Experience',
  studyTitle: 'Education', education: 'Degrees', certifications: 'Certifications', languages: 'Languages', processCta: 'Let’s talk about your process',
  where: 'Where', kind: 'Type', role: 'My role', tools: 'Tools', coverOf: 'Typographic cover of', flowLabel: 'From where to where', flow: ['Before', 'Bridge', 'After'], demo: 'Try the demo (in Spanish)', next: 'Next case',
  footerTitle: 'Let’s talk.', footerLead: 'Tell me which task your team repeats every day. I will reply with a way to measure it and take it off their hands.',
  waText: 'Hi Josué, I saw your portfolio and I would like to talk about a process we still do by hand.', newTab: 'opens in a new tab',
  formLabel: 'Contact form', name: 'Name', email: 'Email', message: 'Which task do you want off your plate?', sending: 'Sending…', send: 'Send message',
  subject: 'Contact from the portfolio', received: 'Received. I will reply soon.', opened: 'Your email app should open with the message ready. Didn’t it open?', viaWa: 'Send it on WhatsApp', failed: 'It could not be sent. Want to try another way?',
  profiles: 'Professional profiles', cv: 'Download CV (Spanish)', cvLabel: 'Download CV as PDF, in Spanish', madeWith: 'handmade with React and GSAP.', top: 'Back to sunrise',
};
export const ui = { es, en };
