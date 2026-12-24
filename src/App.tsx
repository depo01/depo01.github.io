import { useEffect } from 'react';
import { useLocation } from './router';
import { resolve, useI18n } from './i18n';
import { Footer, Header, Sun } from './components/Chrome';
import { Engine } from './engine/router';
import { setupMotion } from './motion/setup';
import Case from './pages/Case';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export function routeMeta(path: string) {
  const { c: { site }, t, home, project: p } = resolve(path);
  if (p) return { title: `${p.title} | ${site.name}`, description: `${p.title}: ${p.summary} ${t.caseOf} ${site.name}.` };
  if (home) return { title: `${site.name} | ${site.tagline} ${t.homeTitle}`, description: site.description };
  return { title: `${t.notFoundTitle} | ${site.name}`, description: t.notFoundDesc };
}

function Meta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = routeMeta(pathname);
    const { lang, c: { site } } = resolve(pathname);
    document.documentElement.lang = lang;
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', m.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', m.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', site.url + pathname);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', site.url + pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  const { t, c: { site }, home, known, project } = useI18n();
  const is404 = !known;
  return (
    <>
      <a className="skip-link" href="#main" data-no-transition>{t.skip}</a>
      <Sun />
      <div id="curtain" aria-hidden="true"><div className="curtain__panel" /></div>
      <div id="loader" role="status" aria-label={t.loading}>
        <div className="loader__inner">
          <span className="loader__name" data-loader-out>{site.name}</span>
          <span className="loader__count" data-loader-out data-loader-count>04:00</span>
        </div>
        <div className="loader__bar" data-loader-bar />
      </div>
      <Header />
      <main id="main" tabIndex={-1} className={is404 ? 'is-404' : undefined}>
        {home ? <Home /> : project ? <Case project={project} /> : <NotFound />}
      </main>
      {!is404 && <Footer />}
      <Meta />
      <Engine setup={setupMotion} />
    </>
  );
}
