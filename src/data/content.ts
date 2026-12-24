import type * as es from './site';

type Row<K extends string> = Record<K, string>[];

/** Forma común del contenido en cada idioma. */
export type Content = {
  site: typeof es.site;
  projects: es.Project[];
  categories: string[];
  method: Row<'n' | 't' | 'd'>;
  services: Row<'n' | 't' | 'd'>;
  contact: typeof es.contact;
  about: typeof es.about;
  languages: Row<'l' | 'v'>;
  stack: Row<'g' | 'v'>;
  path: Row<'when' | 'who' | 'what' | 'd'>;
  study: Row<'what' | 'where'>;
  certs: Row<'what' | 'by'>;
};
