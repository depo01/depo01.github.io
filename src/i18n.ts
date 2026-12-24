// Idioma según la ruta: el español vive en la raíz y el inglés bajo /en/.
import type { Content } from './data/content';
import * as es from './data/site';
import { en } from './data/site.en';
import { ui } from './data/ui';
import { CASE_RE, useLocation } from './router';

export type Lang = 'es' | 'en';
const content: Record<Lang, Content> = { es, en };

/** Ruta resuelta. Lo desconocido es un 404 en español: GitHub Pages sirve un solo 404.html. */
export function resolve(pathname: string) {
  const english = /^\/en(\/|$)/.test(pathname);
  const home = pathname === '/' || /^\/en\/?$/.test(pathname);
  const slug = pathname.match(CASE_RE)?.[1];
  const known = home || es.projects.some((p) => p.slug === slug);
  const lang: Lang = english && known ? 'en' : 'es';
  const base = lang === 'en' ? '/en/' : '/';
  const rest = home ? '' : `work/${slug}/`;
  return {
    lang, base, home, known, t: ui[lang], c: content[lang],
    project: content[lang].projects.find((p) => p.slug === slug),
    alternate: known ? (lang === 'en' ? '/' : '/en/') + rest : '/en/',
  };
}

export const useI18n = () => resolve(useLocation().pathname);
