import { Roll } from '../components/Chrome';
import type { Project } from '../data/site';
import { useI18n } from '../i18n';

export default function Case({ project: p }: { project: Project }) {
  const { t, base, c: { projects } } = useI18n();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="case">
      <header className="case__head" data-hour="7">
        <h1 className="case__title" data-reveal="clip" data-intro>{p.title}</h1>
        <dl className="case__meta" data-reveal="fade" data-intro data-delay="0.3">
          <div><dt>{t.where}</dt><dd>{p.org}</dd></div>
          <div><dt>{t.kind}</dt><dd>{p.kind}</dd></div>
          <div><dt>{t.role}</dt><dd>{p.role}</dd></div>
          <div><dt>{t.tools}</dt><dd>{p.stack}</dd></div>
        </dl>
      </header>

      <figure className="case__cover" style={{ background: p.bg, color: p.fg }} data-reveal="scale" aria-label={`${t.coverOf} ${p.title}`}>
        {p.metric ? (
          <p className="case__metric"><span className="case__n">{p.metric.n}</span><span className="case__u">{p.metric.u}</span></p>
        ) : (
          <span className="case__glyph" aria-hidden="true">{p.title.charAt(0)}</span>
        )}
        <figcaption>{p.summary}</figcaption>
      </figure>

      {p.image && <img className="case__shot" src={p.image.src} alt={p.image.alt} width="1280" height="800" loading="lazy" data-reveal="up" />}
      {p.demo && <a className="cta case__demo" href={p.demo} data-no-transition><Roll>{t.demo}</Roll></a>}

      <div className="case__body" data-hour="10">
        {p.flow && (
          <ol className="flow" data-reveal="up" aria-label={t.flowLabel}>
            {t.flow.map((k, n) => (
              <li key={k}><span className="flow__k">{k}</span><span className="flow__v">{p.flow![n]}</span></li>
            ))}
          </ol>
        )}
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2 data-split="lines">{s.h}</h2>
            <p data-reveal="up">{s.p}</p>
          </section>
        ))}
      </div>

      <a className="case__next" href={`${base}work/${next.slug}/`} data-hour="16">
        <span className="case__next-k">{t.next}</span>
        <span className="case__next-t">{next.title}</span>
      </a>
    </article>
  );
}
