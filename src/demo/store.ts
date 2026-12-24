// Estado de la demo. Todo es ficticio y vive en memoria: al recargar se reinicia, no se guarda ni se envía nada.
export type Patient = { id: number; name: string; phone: string; plan: string };
export type Status = 'Pendiente' | 'Confirmada' | 'Atendida' | 'Cancelada';
export type Appointment = { id: number; patientId: number; day: number; time: string; reason: string; status: Status };
export type Invoice = { id: number; patientId: number; concept: string; amount: number; paid: boolean };
export type State = { patients: Patient[]; appointments: Appointment[]; invoices: Invoice[]; nextId: number };

export type Action =
  | { type: 'addPatient'; patient: Omit<Patient, 'id'> }
  | { type: 'addAppointment'; appointment: Omit<Appointment, 'id' | 'status'> }
  | { type: 'setStatus'; id: number; status: Status }
  | { type: 'pay'; id: number }
  | { type: 'reset' };

export const PLANS = ['Plan A', 'Plan B', 'Privado'];
export const STATUSES: Status[] = ['Pendiente', 'Confirmada', 'Atendida', 'Cancelada'];
export const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
export const FEE = 1500; // tarifa inventada para la demo

export const initial: State = {
  patients: [
    { id: 1, name: 'Paciente Uno', phone: '000-000-0001', plan: 'Plan A' },
    { id: 2, name: 'Paciente Dos', phone: '000-000-0002', plan: 'Privado' },
    { id: 3, name: 'Paciente Tres', phone: '000-000-0003', plan: 'Plan B' },
    { id: 4, name: 'Paciente Cuatro', phone: '000-000-0004', plan: 'Plan A' },
    { id: 5, name: 'Paciente Cinco', phone: '000-000-0005', plan: 'Privado' },
    { id: 6, name: 'Paciente Seis', phone: '000-000-0006', plan: 'Plan B' },
  ],
  appointments: [
    { id: 11, patientId: 1, day: 0, time: '08:30', reason: 'Consulta general', status: 'Atendida' },
    { id: 12, patientId: 2, day: 0, time: '09:15', reason: 'Seguimiento', status: 'Atendida' },
    { id: 13, patientId: 3, day: 1, time: '10:00', reason: 'Consulta general', status: 'Confirmada' },
    { id: 14, patientId: 4, day: 2, time: '08:30', reason: 'Resultados', status: 'Confirmada' },
    { id: 15, patientId: 5, day: 2, time: '11:00', reason: 'Primera visita', status: 'Pendiente' },
    { id: 16, patientId: 6, day: 2, time: '14:30', reason: 'Seguimiento', status: 'Cancelada' },
    { id: 17, patientId: 1, day: 4, time: '09:00', reason: 'Seguimiento', status: 'Pendiente' },
  ],
  invoices: [
    { id: 21, patientId: 1, concept: 'Consulta general', amount: FEE, paid: true },
    { id: 22, patientId: 2, concept: 'Seguimiento', amount: FEE, paid: false },
  ],
  nextId: 100,
};

export function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'addPatient':
      return { ...s, patients: [...s.patients, { ...a.patient, id: s.nextId }], nextId: s.nextId + 1 };
    case 'addAppointment':
      return { ...s, appointments: [...s.appointments, { ...a.appointment, id: s.nextId, status: 'Pendiente' }], nextId: s.nextId + 1 };
    case 'setStatus': {
      const appt = s.appointments.find((x) => x.id === a.id);
      if (!appt || appt.status === 'Atendida') return s; // atendida = ya facturada
      const appointments = s.appointments.map((x) => (x.id === a.id ? { ...x, status: a.status } : x));
      if (a.status !== 'Atendida') return { ...s, appointments };
      const invoice: Invoice = { id: s.nextId, patientId: appt.patientId, concept: appt.reason, amount: FEE, paid: false };
      return { ...s, appointments, invoices: [...s.invoices, invoice], nextId: s.nextId + 1 };
    }
    case 'pay':
      return { ...s, invoices: s.invoices.map((x) => (x.id === a.id ? { ...x, paid: true } : x)) };
    case 'reset':
      return initial;
  }
}

/** Dos citas activas no pueden ocupar el mismo día y hora. */
export const isTaken = (s: State, day: number, time: string) =>
  s.appointments.some((x) => x.day === day && x.time === time && x.status !== 'Cancelada');
