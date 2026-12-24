import { renderToString } from 'react-dom/server';
import App, { routeMeta } from './App';
import { projects, site } from './data/site';
import { resolve } from './i18n';
import { StaticRouter } from './router';

export function render(url: string) {
  return renderToString(
    <StaticRouter url={url}>
      <App />
    </StaticRouter>,
  );
}

export const routes = ['/', '/en/'].flatMap((b) => [b, ...projects.map((p) => `${b}work/${p.slug}/`)]);
export { resolve, routeMeta, site };
