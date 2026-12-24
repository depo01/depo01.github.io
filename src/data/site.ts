// Todo el contenido en un solo archivo. Fuentes: el CV de Josué y su trabajo en ARS Primera (sin nombres de sistemas internos ni cifras de la empresa).
// `placeholder: true` marca lo que el dueño debe confirmar (nombre, dominio, correo público).
export const site = {
  name: 'Josué Batista', // placeholder: el CV no trae nombre; deducido del correo de la cuenta
  role: 'Analista de tecnologías emergentes y desarrollador full-stack',
  tagline: 'Desarrollador full-stack',
  url: 'https://depo01.github.io',
  phone: '+1 829 815 3395',
  whatsapp: '18298153395', // formato wa.me: solo dígitos con código de país
  email: 'josuebatista01p@gmail.com', // placeholder: confirmar que este es el correo público
  cv: '/cv-josue-batista.pdf', // PDF en public/ (CV_Malber_Batista_v3)
  github: 'https://github.com/depo01',
  linkedin: 'https://www.linkedin.com/in/malber-batista', // sin parámetros de seguimiento (utm)
  description:
    'Josué Batista, analista de tecnologías emergentes en ARS Primera y desarrollador full-stack. Automatización de procesos e IA con Python, React, n8n y APIs REST.',
  placeholder: true,
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  category: string; // para el filtro del índice
  featured?: boolean; // aparece en «Destacados», la vista inicial del índice
  image?: { src: string; alt: string }; // solo capturas reales, con datos ficticios
  demo?: string; // enlace a una demo que se puede probar
  org: string;
  label: string; // etiqueta corta de la fila del índice
  period: string;
  metric?: { n: string; u: string }; // cifra del CV, si existe
  flow?: [string, string, string]; // antes, puente, después (solo con hechos del CV)
  summary: string;
  role: string;
  stack: string;
  sections: { h: string; p: string }[];
  bg: string;
  fg: string;
};

// Primero los casos de ARS Primera (trabajo actual); después, los tomados del CV.
export const projects: Project[] = [
  {
    slug: 'licencias-bajo-control',
    featured: true,
    category: 'Automatización',
    title: 'Licencias bajo control',
    kind: 'Integración de sistemas',
    org: 'ARS Primera',
    label: 'ARS Primera, en producción',
    period: 'Actual',
    flow: ['Datos en sistemas separados', 'n8n, Python y APIs', 'Una sola vista'],
    summary: 'Las licencias de Jira, cruzadas con los datos de empleados y visibles en un solo lugar.',
    role: 'Análisis, integración y desarrollo full-stack',
    stack: 'Python, React, n8n, SQL Server, API de Jira',
    sections: [
      { h: 'El problema', p: 'Las licencias estaban en un sistema y los datos de los empleados en otro. Saber quién tenía una licencia, o si seguía haciendo falta, exigía cruzar ambos.' },
      { h: 'La idea', p: 'Integré Jira en la plataforma interna de gestión de licencias: un flujo de n8n sincroniza los datos y un módulo web los muestra, con su API y su reporte en Excel.' },
      { h: 'Qué facilita', p: 'Ver qué licencias están en uso, detectar las que nadie aprovecha y revisar las de personas que ya no están, sin cruzar listas a mano. Está en producción.' },
    ],
    bg: '#0a0d24',
    fg: '#f6f4ee',
  },
  {
    slug: 'compensacion-variable',
    featured: true,
    category: 'Aplicaciones web',
    title: 'Compensación variable',
    kind: 'Aplicación web',
    org: 'ARS Primera',
    label: 'ARS Primera, en pruebas',
    period: 'Actual',
    flow: ['Cierres mensuales', 'FastAPI y React', 'Consulta y comparación'],
    summary: 'Una aplicación para consultar la compensación variable de cada mes y compararla con la nómina.',
    role: 'Análisis y desarrollo full-stack',
    stack: 'Python, FastAPI, React, MariaDB, Docker, Kubernetes, Azure DevOps',
    sections: [
      { h: 'Qué resuelve', p: 'Reúne los cierres mensuales de compensación variable en una aplicación donde se elige el mes, se revisa el resultado y se compara con la nómina.' },
      { h: 'Cómo está hecho', p: 'API en FastAPI, interfaz en React y pruebas automáticas. Comparé sus cálculos con cierres reales para ubicar las diferencias. Se integra en el portal corporativo, que aporta el acceso y los permisos.' },
      { h: 'Qué facilita', p: 'Revisar un cierre y ubicar las diferencias desde una sola pantalla. Hoy está en el ambiente de desarrollo, antes de la prueba con usuarios.' },
    ],
    bg: '#ff4a2a',
    fg: '#0a0d24',
  },
  {
    slug: 'documentos-que-se-leen',
    featured: true,
    category: 'IA aplicada',
    title: 'Documentos que se leen',
    kind: 'OCR con inteligencia artificial',
    org: 'ARS Primera',
    label: 'ARS Primera, trabajo en equipo',
    period: 'Actual',
    flow: ['Documentos en PDF', 'OCR con IA', 'Datos para validar'],
    summary: 'Lectura de documentos médicos con IA para apoyar la revisión de facturas y autorizaciones.',
    role: 'Diagnóstico, corrección e integración, junto al equipo',
    stack: 'Python, modelos de visión, OCR, Kubernetes',
    sections: [
      { h: 'El problema', p: 'Los documentos largos podían fallar a mitad de la lectura, y una sola página con un formato inesperado detenía el trabajo.' },
      { h: 'Mi aporte', p: 'Encontré la causa de los fallos, hice que el proceso tolerara esas respuestas del modelo y participé en la integración del OCR con la aplicación donde trabaja el equipo.' },
      { h: 'Qué facilita', p: 'Tener los datos extraídos junto al documento original para revisarlos. Lo que no se lee con seguridad queda pendiente de que una persona lo valide.' },
    ],
    bg: '#bcd4ff',
    fg: '#0a0d24',
  },
  {
    slug: 'avisos-a-tiempo',
    category: 'Automatización',
    title: 'Avisos a tiempo',
    kind: 'Automatización con n8n',
    org: 'ARS Primera',
    label: 'ARS Primera, n8n y Teams',
    period: 'Actual',
    flow: ['Revisar a mano', 'n8n', 'Aviso en Teams o correo'],
    summary: 'Flujos que avisan al equipo cuando algo falla o necesita atención.',
    role: 'Diseño y desarrollo de los flujos',
    stack: 'n8n, JavaScript, Microsoft Teams, Outlook, OpenAI API, Azure DevOps',
    sections: [
      { h: 'El problema', p: 'Un proceso automático que falla en silencio puede pasar horas sin que nadie lo note. Y un aviso repetido treinta veces termina ignorado.' },
      { h: 'La idea', p: 'Un flujo compartido avisa por Teams qué falló y dónde, y agrupa las repeticiones. También simplifiqué las notificaciones de presupuesto por correo, de 30 pasos a 6.' },
      { h: 'En prototipo', p: 'Un monitor de Kubernetes que envía un diagnóstico hecho con IA, y un asistente que propone las tareas de una historia de usuario y solo las crea si una persona las aprueba.' },
    ],
    bg: '#ffd21f',
    fg: '#0a0d24',
  },
  {
    slug: 'del-excel-al-sistema',
    featured: true,
    category: 'Automatización',
    title: 'Del Excel al sistema',
    kind: 'Automatización de procesos',
    org: 'Atlas TecnoGroup',
    label: 'Atlas TecnoGroup',
    period: 'Desarrollador y analista',
    metric: { n: '10+', u: 'horas por semana' },
    flow: ['Excel manual', 'APIs REST y Python', 'Sistema en React con API'],
    summary: 'Un flujo que vivía en Excel, convertido en sistema. Más de 10 horas semanales devueltas.',
    role: 'Desarrollador, analista y administrador de base de datos',
    stack: 'Python, APIs REST, React, OpenAI API',
    sections: [
      { h: 'El problema', p: 'Un flujo de trabajo vivía en una hoja de Excel y se repetía a mano. El reporting manual se llevaba horas cada semana.' },
      { h: 'La idea', p: 'Rediseñé el flujo como un sistema con React y una API, y automaticé los procesos internos con APIs REST y Python. La lógica quedó pensada para replicarse en Make, n8n o Zapier.' },
      { h: 'El resultado', p: 'Más de 10 horas semanales ahorradas en reporting manual. Además, prototipos con modelos de lenguaje (OpenAI API) que clasifican y resumen datos operativos de forma automática.' },
    ],
    bg: '#2433ff',
    fg: '#f6f4ee',
  },
  {
    slug: 'dos-horas-menos',
    category: 'Datos y BI',
    title: 'Dos horas menos al día',
    kind: 'Monitoreo y reportes',
    org: 'Dominican Watchman',
    label: 'Dominican Watchman',
    period: 'Analista de base de datos Jr.',
    metric: { n: '2', u: 'horas menos cada día' },
    flow: ['Monitoreo y reporte a mano', 'Python y Power BI', 'Proceso automático'],
    summary: 'Monitoreo y reportes automáticos que eliminaron un proceso manual diario de 2 horas.',
    role: 'Analista de base de datos Jr.',
    stack: 'Python, SQL Server, Power BI, APIs',
    sections: [
      { h: 'El problema', p: 'Monitorear el rendimiento de las bases de datos y armar los reportes era un proceso manual que ocupaba 2 horas cada día.' },
      { h: 'La idea', p: 'Automaticé el monitoreo y los reportes con Python y Power BI, con flujos al estilo Zapier o Make sobre SQL Server y APIs.' },
      { h: 'El resultado', p: 'Se eliminó un proceso manual diario de 2 horas.' },
    ],
    bg: '#ffd21f',
    fg: '#0a0d24',
  },
  {
    slug: 'crm-medico',
    image: { src: '/work/crm-demo.png', alt: 'Resumen de la demo: totales, citas por día y próximas citas, con datos ficticios' },
    demo: '/demo/crm/',
    featured: true,
    category: 'Aplicaciones web',
    title: 'CRM médico',
    kind: 'Aplicación web',
    org: 'Proyecto destacado',
    label: 'Pacientes, citas y facturación',
    period: 'Proyecto destacado',
    summary: 'Pacientes, citas y facturación en una sola aplicación, con dashboards de Power BI.',
    role: 'Diseño y desarrollo full-stack',
    stack: 'React, FastAPI, PostgreSQL, Power BI',
    sections: [
      { h: 'Qué resuelve', p: 'Una aplicación de gestión para consultorios: pacientes, citas y facturación en el mismo lugar.' },
      { h: 'Cómo está hecho', p: 'Interfaz en React, API en FastAPI y datos en PostgreSQL. Los dashboards analíticos de Power BI se integran dentro de la aplicación.' },
      { h: 'La demo', p: 'Una versión pequeña que hice para este portafolio, con datos inventados. Corre solo en el navegador, sin el backend ni Power BI: puedes agregar pacientes, agendar citas y registrar pagos.' },
    ],
    bg: '#ff4a2a',
    fg: '#0a0d24',
  },
];

// Filtros: «Destacados» (vista inicial), «Todos» y las categorías en el orden en que aparecen.
export const categories: string[] = ['Destacados', 'Todos', ...new Set(projects.map((p) => p.category))];

export const method = [
  { n: '1', t: 'Mirar', d: 'Primero observo la tarea tal como se hace hoy: quién la repite, cuándo y con qué herramientas.' },
  { n: '2', t: 'Medir', d: 'Anoto cuántas horas cuesta. Sin ese número no hay forma de saber si ayudó.' },
  { n: '3', t: 'Automatizar', d: 'Python, APIs REST y, si conviene, un modelo de lenguaje. La lógica queda lista para llevarse a Make, n8n o Zapier.' },
  { n: '4', t: 'Contar horas', d: 'Al final se mide lo mismo que al principio: las horas que le devolví al equipo.' },
];

// Servicios: solo lo que respalda el CV (Python, APIs REST, React, Power BI, OpenAI API).
export const services = [
  { n: '1', t: 'De Excel a sistema', d: 'Convierto un flujo que vive en hojas de cálculo en una aplicación con React y una API.' },
  { n: '2', t: 'Reportes automáticos', d: 'Monitoreo y reportes con Python, SQL y Power BI, sin armarlos a mano cada semana.' },
  { n: '3', t: 'Integraciones y APIs', d: 'Conecto sistemas con APIs REST y webhooks; la lógica es replicable en Make, n8n o Zapier.' },
  { n: '4', t: 'IA aplicada', d: 'Prototipos con modelos de lenguaje (OpenAI API) que clasifican y resumen datos operativos.' },
];

// Contacto: sin `formEndpoint` el formulario abre el correo del visitante (mailto).
// Para recibir mensajes directo, poner aquí la URL de un servicio como Formspree o Web3Forms.
export const contact = {
  formEndpoint: '', // ejemplo: 'https://formspree.io/f/xxxxxxx'
  responseTime: 'Respondo en menos de 24 horas', // EJEMPLO
  location: 'República Dominicana, GMT-4', // EJEMPLO
};

export const about = {
  photo: '/foto-josue.webp', // retrato en tinta (#0a0d24) con fondo transparente; el original mide 96 × 96
  photoAlt: 'Retrato de Josué Batista',
  now: 'Hoy soy analista de tecnologías emergentes en ARS Primera, donde llevo la automatización y la IA a procesos internos.',
};

export const languages = [
  { l: 'Español', v: 'Nativo' },
  { l: 'Inglés', v: 'Intermedio' },
];

export const stack = [
  { g: 'Frontend', v: 'React, TypeScript, JavaScript, HTML y CSS' },
  { g: 'Backend', v: 'Python, FastAPI, C#, Node.js (básico)' },
  { g: 'Datos', v: 'SQL Server, MySQL, Oracle PL/SQL, MongoDB' },
  { g: 'Automatización e IA', v: 'Make, Zapier, n8n, APIs REST, Webhooks, OpenAI API, LangChain (básico)' },
  { g: 'Entorno', v: 'Docker, Kubernetes (básico), Azure DevOps, Git, Power BI, Windows y Linux' },
];

export const path = [
  {
    when: 'Actual',
    who: 'ARS Primera',
    what: 'Analista de tecnologías emergentes',
    d: 'Aplicaciones internas con FastAPI y React, integraciones y avisos con n8n, y lectura de documentos con IA.',
  },
  {
    when: 'Antes',
    who: 'Atlas TecnoGroup',
    what: 'Desarrollador, analista y administrador de base de datos',
    d: 'Automatización de procesos internos con APIs REST y Python, y prototipos con modelos de lenguaje.',
  },
  {
    when: 'Antes',
    who: 'Dominican Watchman',
    what: 'Analista de base de datos Jr.',
    d: 'Administración de SQL Server, monitoreo de rendimiento y reportes con Power BI.',
  },
  {
    when: '2016 a 2019',
    who: 'COPI-NET',
    what: 'Encargado de ventas, digitación y desarrollo',
    d: 'Sistemas de facturación interna y digitalización de datos. La eficiencia operativa subió un 20 %.',
  },
];

export const study = [
  { what: 'Licenciatura en Informática', where: 'UCATEBA, Universidad Católica Tecnológica de Barahona' },
  { what: 'Bachiller', where: 'Liceo Politécnico Cruce de Palo Alto' },
];

export const certs = [
  { what: 'Desarrollo de aplicaciones web con ASP.NET MVC', by: 'Mescyt' },
  { what: 'Programación de bases de datos Oracle', by: 'Mescyt' },
  { what: 'Desarrollo de aplicaciones móviles con Android', by: 'INFOTEP, Mescyt' },
  { what: 'Excel avanzado', by: 'INFOTEP' },
  { what: 'Manejador de paquete de oficina e internet', by: 'INFOTEP' },
];
