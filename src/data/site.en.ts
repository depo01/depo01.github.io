// Versión en inglés. Solo textos: los datos que no cambian (contacto, colores, imágenes, cifras) se heredan de site.ts.
import type { Content } from './content';
import * as es from './site';
import type { Project } from './site';

type Texts = Pick<Project, 'category' | 'title' | 'kind' | 'org' | 'label' | 'period' | 'summary' | 'role' | 'stack' | 'sections' | 'flow'> & { unit?: string; alt?: string };

const texts: Record<string, Texts> = {
  'licencias-bajo-control': {
    category: 'Automation', title: 'Licenses under control', kind: 'Systems integration', org: 'ARS Primera', label: 'ARS Primera, in production', period: 'Current',
    flow: ['Data in separate systems', 'n8n, Python and APIs', 'A single view'],
    summary: 'Jira licenses matched with employee data and visible in one place.',
    role: 'Analysis, integration and full-stack development', stack: 'Python, React, n8n, SQL Server, Jira API',
    sections: [
      { h: 'The problem', p: 'Licenses lived in one system and employee data in another. Knowing who had a license, or whether it was still needed, meant cross-checking both.' },
      { h: 'The idea', p: 'I integrated Jira into the internal license management platform: an n8n workflow syncs the data and a web module displays it, with its own API and Excel report.' },
      { h: 'What it makes easier', p: 'Seeing which licenses are in use, spotting the ones nobody uses and reviewing those of people who have left, without comparing lists by hand. It is in production.' },
    ],
  },
  'compensacion-variable': {
    category: 'Web apps', title: 'Variable pay', kind: 'Web application', org: 'ARS Primera', label: 'ARS Primera, in testing', period: 'Current',
    flow: ['Monthly closings', 'FastAPI and React', 'Review and compare'],
    summary: 'An application to review each month’s variable pay and compare it with payroll.',
    role: 'Analysis and full-stack development', stack: 'Python, FastAPI, React, MariaDB, Docker, Kubernetes, Azure DevOps',
    sections: [
      { h: 'What it solves', p: 'It brings the monthly variable pay closings into one application where you pick a month, review the result and compare it with payroll.' },
      { h: 'How it is built', p: 'FastAPI backend, React interface and automated tests. I compared its calculations with real closings to locate the differences. It plugs into the corporate portal, which handles access and permissions.' },
      { h: 'What it makes easier', p: 'Reviewing a closing and finding differences from a single screen. It is currently in the development environment, ahead of user testing.' },
    ],
  },
  'documentos-que-se-leen': {
    category: 'Applied AI', title: 'Documents that read themselves', kind: 'AI-powered OCR', org: 'ARS Primera', label: 'ARS Primera, team project', period: 'Current',
    flow: ['PDF documents', 'OCR with AI', 'Data to validate'],
    summary: 'Reading medical documents with AI to support the review of invoices and authorizations.',
    role: 'Diagnosis, fixes and integration, with the team', stack: 'Python, vision models, OCR, Kubernetes',
    sections: [
      { h: 'The problem', p: 'Long documents could fail halfway through, and a single page with an unexpected format stopped the whole job.' },
      { h: 'My contribution', p: 'I found the cause of the failures, made the process tolerate those model responses and helped integrate the OCR with the application the team works in.' },
      { h: 'What it makes easier', p: 'Having the extracted data next to the original document for review. Anything that is not read reliably stays pending until a person validates it.' },
    ],
  },
  'avisos-a-tiempo': {
    category: 'Automation', title: 'Alerts on time', kind: 'Automation with n8n', org: 'ARS Primera', label: 'ARS Primera, n8n and Teams', period: 'Current',
    flow: ['Checking by hand', 'n8n', 'Teams or email alert'],
    summary: 'Workflows that tell the team when something fails or needs attention.',
    role: 'Workflow design and development', stack: 'n8n, JavaScript, Microsoft Teams, Outlook, OpenAI API, Azure DevOps',
    sections: [
      { h: 'The problem', p: 'An automated process that fails silently can go unnoticed for hours. And an alert repeated thirty times ends up ignored.' },
      { h: 'The idea', p: 'A shared workflow reports in Teams what failed and where, and groups repeated failures. I also simplified the budget email notifications, from 30 steps to 6.' },
      { h: 'Prototypes', p: 'A Kubernetes monitor that sends an AI-written diagnosis, and an assistant that suggests the tasks for a user story and only creates them if a person approves.' },
    ],
  },
  'del-excel-al-sistema': {
    category: 'Automation', title: 'From Excel to system', kind: 'Process automation', org: 'Atlas TecnoGroup', label: 'Atlas TecnoGroup', period: 'Developer and analyst', unit: 'hours per week',
    flow: ['Manual Excel', 'REST APIs and Python', 'React system with an API'],
    summary: 'A workflow that lived in Excel, turned into a system. More than 10 hours a week given back.',
    role: 'Developer, analyst and database administrator', stack: 'Python, REST APIs, React, OpenAI API',
    sections: [
      { h: 'The problem', p: 'A workflow lived in an Excel sheet and was repeated by hand. Manual reporting took hours every week.' },
      { h: 'The idea', p: 'I redesigned the workflow as a system with React and an API, and automated internal processes with REST APIs and Python. The logic can be replicated in Make, n8n or Zapier.' },
      { h: 'The result', p: 'More than 10 hours a week saved on manual reporting, plus prototypes with language models (OpenAI API) that classify and summarize operational data automatically.' },
    ],
  },
  'dos-horas-menos': {
    category: 'Data and BI', title: 'Two hours less a day', kind: 'Monitoring and reporting', org: 'Dominican Watchman', label: 'Dominican Watchman', period: 'Junior database analyst', unit: 'hours less every day',
    flow: ['Manual monitoring and reports', 'Python and Power BI', 'Automatic process'],
    summary: 'Automated monitoring and reports that removed a 2-hour daily manual process.',
    role: 'Junior database analyst', stack: 'Python, SQL Server, Power BI, APIs',
    sections: [
      { h: 'The problem', p: 'Monitoring database performance and putting the reports together was a manual process that took 2 hours every day.' },
      { h: 'The idea', p: 'I automated monitoring and reporting with Python and Power BI, with Zapier- or Make-style workflows on top of SQL Server and APIs.' },
      { h: 'The result', p: 'A 2-hour daily manual process was eliminated.' },
    ],
  },
  'crm-medico': {
    category: 'Web apps', title: 'Medical CRM', kind: 'Web application', org: 'Featured project', label: 'Patients, appointments and billing', period: 'Featured project',
    summary: 'Patients, appointments and billing in a single application, with Power BI dashboards.',
    role: 'Full-stack design and development', stack: 'React, FastAPI, PostgreSQL, Power BI',
    alt: 'Demo summary in Spanish: totals, appointments per day and upcoming appointments, with fictional data',
    sections: [
      { h: 'What it solves', p: 'A management application for medical practices: patients, appointments and billing in the same place.' },
      { h: 'How it is built', p: 'React interface, FastAPI backend and PostgreSQL data. Power BI analytical dashboards are embedded in the application.' },
      { h: 'The demo', p: 'A small version I made for this portfolio, with made-up data. It runs only in the browser, without the backend or Power BI: you can add patients, book appointments and record payments.' },
    ],
  },
};

const projects: Project[] = es.projects.map((p) => {
  const { unit, alt, ...t } = texts[p.slug];
  return { ...p, ...t, metric: p.metric && { n: p.metric.n, u: unit ?? p.metric.u }, image: p.image && { src: p.image.src, alt: alt ?? p.image.alt } };
});

export const en: Content = {
  site: {
    ...es.site,
    role: 'Emerging technologies analyst and full-stack developer',
    tagline: 'Full-stack developer',
    description: 'Josué Batista, emerging technologies analyst at ARS Primera and full-stack developer. Process automation and AI with Python, React, n8n and REST APIs.',
  },
  projects,
  categories: ['Featured', 'All', ...new Set(projects.map((p) => p.category))],
  method: [
    { n: '1', t: 'Watch', d: 'First I look at the task as it is done today: who repeats it, when and with which tools.' },
    { n: '2', t: 'Measure', d: 'I write down how many hours it costs. Without that number there is no way to know if it helped.' },
    { n: '3', t: 'Automate', d: 'Python, REST APIs and, when it makes sense, a language model. The logic is ready to move to Make, n8n or Zapier.' },
    { n: '4', t: 'Count hours', d: 'At the end I measure the same thing as at the start: the hours given back to the team.' },
  ],
  services: [
    { n: '1', t: 'From Excel to system', d: 'I turn a workflow that lives in spreadsheets into an application with React and an API.' },
    { n: '2', t: 'Automatic reports', d: 'Monitoring and reports with Python, SQL and Power BI, without building them by hand every week.' },
    { n: '3', t: 'Integrations and APIs', d: 'I connect systems with REST APIs and webhooks; the logic can be replicated in Make, n8n or Zapier.' },
    { n: '4', t: 'Applied AI', d: 'Prototypes with language models (OpenAI API) that classify and summarize operational data.' },
  ],
  contact: { ...es.contact, responseTime: 'I reply within 24 hours', location: 'Dominican Republic, GMT-4' },
  about: { ...es.about, photoAlt: 'Portrait of Josué Batista', now: 'I am currently an emerging technologies analyst at ARS Primera, where I bring automation and AI to internal processes.' },
  languages: [{ l: 'Spanish', v: 'Native' }, { l: 'English', v: 'Intermediate' }],
  stack: [
    { g: 'Frontend', v: 'React, TypeScript, JavaScript, HTML and CSS' },
    { g: 'Backend', v: 'Python, FastAPI, C#, Node.js (basic)' },
    { g: 'Data', v: 'SQL Server, MySQL, Oracle PL/SQL, MongoDB' },
    { g: 'Automation and AI', v: 'Make, Zapier, n8n, REST APIs, Webhooks, OpenAI API, LangChain (basic)' },
    { g: 'Environment', v: 'Docker, Kubernetes (basic), Azure DevOps, Git, Power BI, Windows and Linux' },
  ],
  path: [
    { when: 'Current', who: 'ARS Primera', what: 'Emerging technologies analyst', d: 'Internal applications with FastAPI and React, integrations and alerts with n8n, and document reading with AI.' },
    { when: 'Before', who: 'Atlas TecnoGroup', what: 'Developer, analyst and database administrator', d: 'Internal process automation with REST APIs and Python, and prototypes with language models.' },
    { when: 'Before', who: 'Dominican Watchman', what: 'Junior database analyst', d: 'SQL Server administration, performance monitoring and Power BI reports.' },
    { when: '2016 to 2019', who: 'COPI-NET', what: 'Sales, data entry and development lead', d: 'Internal billing systems and data digitization. Operational efficiency rose by 20%.' },
  ],
  study: [
    { what: 'Bachelor’s degree in Computer Science', where: 'UCATEBA, Universidad Católica Tecnológica de Barahona' },
    { what: 'High school diploma', where: 'Liceo Politécnico Cruce de Palo Alto' },
  ],
  certs: [
    { what: 'Web application development with ASP.NET MVC', by: 'Mescyt' },
    { what: 'Oracle database programming', by: 'Mescyt' },
    { what: 'Mobile application development with Android', by: 'INFOTEP, Mescyt' },
    { what: 'Advanced Excel', by: 'INFOTEP' },
    { what: 'Office suite and internet', by: 'INFOTEP' },
  ],
};
