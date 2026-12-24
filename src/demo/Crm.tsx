import { useReducer, useState, type FormEvent } from 'react';
import { DAYS, PLANS, STATUSES, initial, isTaken, reducer, type Action, type State, type Status } from './store';

const TABS = ['Resumen', 'Pacientes', 'Citas', 'Facturación'] as const;
type Tab = (typeof TABS)[number];
type ViewProps = { state: State; dispatch: (a: Action) => void };

const money = (n: number) => `RD$ ${n.toLocaleString('es-DO')}`;
const nameOf = (s: State, id: number) => s.patients.find((p) => p.id === id)?.name ?? 'Sin paciente';
const byDate = (a: { day: number; time: string }, b: { day: number; time: string }) => a.day - b.day || a.time.localeCompare(b.time);

function Summary({ state }: ViewProps) {
  const active = state.appointments.filter((a) => a.status !== 'Cancelada');
  const sum = (paid: boolean) => state.invoices.filter((i) => i.paid === paid).reduce((t, i) => t + i.amount, 0);
  const perDay = DAYS.map((_, d) => active.filter((a) => a.day === d).length);
  const max = Math.max(1, ...perDay);
  const next = active.filter((a) => a.status !== 'Atendida').sort(byDate).slice(0, 4);
  return (
    <>
      <dl className="stats">
        <div><dt>Pacientes</dt><dd>{state.patients.length}</dd></div>
        <div><dt>Citas de la semana</dt><dd>{active.length}</dd></div>
        <div><dt>Cobrado</dt><dd>{money(sum(true))}</dd></div>
        <div><dt>Por cobrar</dt><dd>{money(sum(false))}</dd></div>
      </dl>
      <div className="split">
        <section className="card">
          <h2>Citas por día</h2>
          <ul className="bars">
            {DAYS.map((d, i) => (
              <li key={d}><span>{d}</span><span className="bars__track"><span className="bars__fill" style={{ width: `${(perDay[i] / max) * 100}%` }} /></span><b>{perDay[i]}</b></li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2>Próximas citas</h2>
          {next.length === 0 ? <p className="empty">No quedan citas pendientes esta semana.</p> : (
            <ul className="next">
              {next.map((a) => <li key={a.id}><b>{DAYS[a.day]}, {a.time}</b><span>{nameOf(state, a.patientId)}</span><span>{a.reason}</span></li>)}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

function Patients({ state, dispatch }: ViewProps) {
  const [query, setQuery] = useState('');
  const found = state.patients.filter((p) => `${p.name} ${p.phone} ${p.plan}`.toLowerCase().includes(query.trim().toLowerCase()));
  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name')).trim();
    if (!name) return;
    dispatch({ type: 'addPatient', patient: { name, phone: String(data.get('phone')).trim() || 'Sin teléfono', plan: String(data.get('plan')) } });
    e.currentTarget.reset();
    setQuery('');
  }
  return (
    <div className="split split--side">
      <section className="card">
        <div className="card__head">
          <h2>Pacientes</h2>
          <label className="field field--inline"><span>Buscar</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        </div>
        {found.length === 0 ? <p className="empty">Ningún paciente coincide con «{query}».</p> : (
          <table>
            <thead><tr><th>Nombre</th><th>Teléfono</th><th>Plan</th></tr></thead>
            <tbody>{found.map((p) => <tr key={p.id}><td data-l="Nombre">{p.name}</td><td data-l="Teléfono">{p.phone}</td><td data-l="Plan">{p.plan}</td></tr>)}</tbody>
          </table>
        )}
      </section>
      <form className="card form" onSubmit={add}>
        <h2>Nuevo paciente</h2>
        <label className="field"><span>Nombre (inventado)</span><input name="name" required maxLength={60} autoComplete="off" /></label>
        <label className="field"><span>Teléfono</span><input name="phone" maxLength={20} autoComplete="off" /></label>
        <label className="field"><span>Plan</span><select name="plan">{PLANS.map((p) => <option key={p}>{p}</option>)}</select></label>
        <button className="btn" type="submit">Agregar paciente</button>
      </form>
    </div>
  );
}

function Appointments({ state, dispatch }: ViewProps) {
  const [error, setError] = useState('');
  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const day = Number(data.get('day'));
    const time = String(data.get('time'));
    if (isTaken(state, day, time)) { setError(`Ya hay una cita el ${DAYS[day].toLowerCase()} a las ${time}. Elige otra hora.`); return; }
    setError('');
    dispatch({ type: 'addAppointment', appointment: { patientId: Number(data.get('patient')), day, time, reason: String(data.get('reason')).trim() || 'Consulta general' } });
  }
  return (
    <div className="split split--side">
      <section className="card">
        <h2>Agenda de la semana</h2>
        <table>
          <thead><tr><th>Día</th><th>Hora</th><th>Paciente</th><th>Motivo</th><th>Estado</th></tr></thead>
          <tbody>
            {[...state.appointments].sort(byDate).map((a) => (
              <tr key={a.id}>
                <td data-l="Día">{DAYS[a.day]}</td><td data-l="Hora">{a.time}</td><td data-l="Paciente">{nameOf(state, a.patientId)}</td><td data-l="Motivo">{a.reason}</td>
                <td data-l="Estado">
                  {a.status === 'Atendida' ? <span className="tag tag--ok">Atendida</span> : (
                    <select aria-label={`Estado de la cita de ${nameOf(state, a.patientId)}, ${DAYS[a.day]} ${a.time}`} value={a.status} onChange={(e) => dispatch({ type: 'setStatus', id: a.id, status: e.target.value as Status })}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hint">Al marcar una cita como «Atendida» se crea su factura.</p>
      </section>
      <form className="card form" onSubmit={add}>
        <h2>Nueva cita</h2>
        <label className="field"><span>Paciente</span><select name="patient">{state.patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label className="field"><span>Día</span><select name="day">{DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></label>
        <label className="field"><span>Hora</span><input name="time" type="time" defaultValue="10:00" required /></label>
        <label className="field"><span>Motivo</span><input name="reason" maxLength={60} autoComplete="off" /></label>
        <button className="btn" type="submit">Agendar cita</button>
        <p className="error" role="alert">{error}</p>
      </form>
    </div>
  );
}

function Billing({ state, dispatch }: ViewProps) {
  return (
    <section className="card">
      <h2>Facturas</h2>
      <table>
        <thead><tr><th>Número</th><th>Paciente</th><th>Concepto</th><th>Monto</th><th>Estado</th></tr></thead>
        <tbody>
          {state.invoices.map((i) => (
            <tr key={i.id}>
              <td data-l="Número">F-{String(i.id).padStart(4, '0')}</td><td data-l="Paciente">{nameOf(state, i.patientId)}</td><td data-l="Concepto">{i.concept}</td><td data-l="Monto">{money(i.amount)}</td>
              <td data-l="Estado">{i.paid ? <span className="tag tag--ok">Pagada</span> : <button className="btn btn--s" type="button" onClick={() => dispatch({ type: 'pay', id: i.id })}>Registrar pago<span className="sr-only"> de la factura F-{String(i.id).padStart(4, '0')}</span></button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const VIEWS = { Resumen: Summary, Pacientes: Patients, Citas: Appointments, 'Facturación': Billing } satisfies Record<Tab, (p: ViewProps) => React.JSX.Element>;

export default function Crm() {
  const [state, dispatch] = useReducer(reducer, initial);
  const [tab, setTab] = useState<Tab>('Resumen');
  const View = VIEWS[tab];
  return (
    <>
      <aside className="notice" aria-label="Aviso"><b>Demo con datos ficticios.</b> Funciona solo en tu navegador: no guarda ni envía nada.</aside>
      <header className="top">
        <h1>CRM médico</h1>
        <nav aria-label="Secciones">
          {TABS.map((t) => <button key={t} type="button" aria-current={t === tab ? 'page' : undefined} onClick={() => setTab(t)}>{t}</button>)}
        </nav>
        <div className="top__end">
          <button className="link" type="button" onClick={() => dispatch({ type: 'reset' })}>Reiniciar datos</button>
          <a className="link" href="/work/crm-medico/">Volver al caso</a>
        </div>
      </header>
      <main><View state={state} dispatch={dispatch} /></main>
    </>
  );
}
