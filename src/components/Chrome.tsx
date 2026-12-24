import { memo, useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation } from '../router';
import { useI18n } from '../i18n';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Formulario: con `contact.formEndpoint` envía por fetch; sin él, abre el correo del visitante. */
function ContactForm() {
  const { t, c: { contact, site } } = useI18n();
  const [status, setStatus] = useState<Status>('idle');
  const [draft, setDraft] = useState(''); // para ofrecer el mismo mensaje por WhatsApp

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('empresa')) return; // trampa para bots: un humano no lo ve ni lo llena
    const name = String(data.get('nombre') ?? '').trim();
    const email = String(data.get('correo') ?? '').trim();
    const message = String(data.get('mensaje') ?? '').trim();

    setDraft(`${message}\n\n${name}\n${email}`);

    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`${t.subject}: ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} aria-label={t.formLabel}>
      <div className="form__row">
        <label className="form__field">
          <span>{t.name}</span>
          <input name="nombre" type="text" autoComplete="name" required maxLength={80} />
        </label>
        <label className="form__field">
          <span>{t.email}</span>
          <input name="correo" type="email" autoComplete="email" required maxLength={120} />
        </label>
      </div>
      <label className="form__field">
        <span>{t.message}</span>
        <textarea name="mensaje" rows={4} required maxLength={1500} />
      </label>
      <label className="form__trap" aria-hidden="true">
        Empresa
        <input name="empresa" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form__foot">
        <button className="cta" type="submit" disabled={status === 'sending'}>
          <Roll>{status === 'sending' ? t.sending : t.send}</Roll>
        </button>
        <p className="form__status" role="status" aria-live="polite">
          {status === 'sent' && (contact.formEndpoint ? t.received : t.opened)}
          {status === 'error' && t.failed}
          {(status === 'error' || (status === 'sent' && !contact.formEndpoint)) && (
            <>{' '}<a className="form__wa" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(draft)}`} target="_blank" rel="noopener noreferrer">{t.viaWa}</a></>
          )}
        </p>
      </div>
      <p className="form__meta">{contact.responseTime} · {contact.location}</p>
    </form>
  );
}

/** Rodillo de texto: el texto sube y su copia (text-shadow, no está en el DOM) ocupa su lugar. */
export function Roll({ children }: { children: string }) {
  return <span className="roll"><span>{children}</span></span>;
}

const TICKS = Array.from({ length: 72 }, (_, i) => i);

/** El sol: un anillo con marcas, siempre detrás del contenido. Persiste entre páginas. */
export const Sun = memo(function Sun() {
  return (
    <div id="sun" aria-hidden="true">
      <div className="sun__breathe">
        <svg className="sun__body" viewBox="0 0 200 200" fill="none">
          <circle className="sun__core" cx="100" cy="100" r="72" />
          <circle className="sun__ring" cx="100" cy="100" r="98" />
        </svg>
        <svg className="sun__ticks" viewBox="0 0 200 200" fill="none">
          {TICKS.map((i) => {
            const long = i % 6 === 0;
            return <line key={i} x1="100" y1={long ? 6 : 10} x2="100" y2={long ? 22 : 17} transform={`rotate(${i * 5} 100 100)`} />;
          })}
        </svg>
      </div>
    </div>
  );
});

/** Reloj: lo actualiza el módulo conductor; React no lo vuelve a tocar. */
const Clock = memo(function Clock() {
  return (
    <p className="clock">
      <span className="clock__time" data-clock>05:00</span>
      <span className="clock__label" data-clock-label>Amanecer</span>
    </p>
  );
});

export function Header() {
  const { pathname } = useLocation();
  const { t, base, home, alternate, lang, c: { site } } = useI18n();
  const to = (hash: string) => (home ? hash : `${base}${hash}`);
  return (
    <header className="header">
      <a className="header__brand" href={base} aria-current={home ? 'page' : undefined}>
        <Roll>JB</Roll><span className="sr-only"> {site.name}, {t.homeLabel}</span>
      </a>
      <Clock />
      <nav className="header__nav" aria-label={t.navLabel}>
        <a href={to('#trabajo')} aria-current={pathname.includes('/work/') ? 'page' : undefined}><Roll>{t.work}</Roll></a>
        <a className="hide-s" href={to('#sobre')}><Roll>{t.aboutLink}</Roll></a>
        {/* Carga completa: SplitText reescribe el DOM y React no podría cambiarle el idioma en caliente. */}
        <a href={alternate} hrefLang={lang === 'es' ? 'en' : 'es'} aria-label={`${t.switchTo}: ${t.switchLabel}`} data-no-transition><Roll>{t.switchTo}</Roll></a>
        <a className="pill" href={to('#contacto')}><Roll>{t.talk}</Roll></a>
      </nav>
    </header>
  );
}

export function Footer() {
  const { t, base, home, c: { site } } = useI18n();
  return (
    <footer id="contacto" className="footer" data-hour="19" data-hour-end="22">
      <h2 className="footer__title" data-split="lines">{t.footerTitle}</h2>
      <p className="footer__lead" data-reveal="fade">
        {t.footerLead}
      </p>
      <div className="footer__contact">
        <a
          className="footer__mail"
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${site.phone} (${t.newTab})`}
        >
          <Roll>{site.phone}</Roll>
        </a>
        <span className="footer__via">WhatsApp</span>
        <a className="footer__mail footer__mail--s" href={`mailto:${site.email}`} data-no-transition><Roll>{site.email}</Roll></a>
      </div>
      <ContactForm />
      <ul className="footer__social" aria-label={t.profiles}>
        <li>
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${t.newTab})`}><Roll>GitHub</Roll></a>
        </li>
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${t.newTab})`}><Roll>LinkedIn</Roll></a>
        </li>
        <li>
          <a href={site.cv} download data-no-transition aria-label={t.cvLabel}><Roll>{t.cv}</Roll></a>
        </li>
      </ul>
      <div className="footer__base">
        <p>© 2026 {site.name}. {site.tagline}, {t.madeWith}</p>
        <a className="footer__up" href={home ? '#inicio' : base}><Roll>{t.top}</Roll></a>
      </div>
    </footer>
  );
}
