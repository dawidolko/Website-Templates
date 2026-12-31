/*
 * The appointment form in four steps: department, doctor, hour, details. The free hours are made up
 * from the date, so they stay the same during a day. Nothing is sent or stored.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { departments, doctors, floorName, site } from '../site.config';

const steps = ['Department', 'Doctor', 'Hour', 'You'] as const;
const long: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };

const hoursOf = (doctorId: string, date: Date) => {
  const start = date.getDay() === 6 ? 8 : 8.5;
  const count = date.getDay() === 6 ? 12 : 24;
  return Array.from({ length: count }, (_, index) => start + index / 3)
    .filter((_, index) => (date.getDate() * 5 + index * 7 + doctorId.length * 3 + doctorId.charCodeAt(0)) % 9 < 3)
    .map((hour) => `${String(Math.floor(hour + 0.001)).padStart(2, '0')}:${String(Math.round((hour % 1) * 60) % 60).padStart(2, '0')}`);
};

const Choice = ({ name, value, checked, line, side, title, text, onPick }: { name: string; value: string; checked: boolean; line: string; side: string; title: string; text: string; onPick: (value: string) => void }) => (
  <label className="choice" style={{ '--l': `var(--${line})` } as CSSProperties}>
    <input type="radio" name={name} value={value} checked={checked} onChange={() => onPick(value)} />
    <span className="row-span-2 text-3xl font-light tabular-nums">{side}</span>
    <span className="text-xl font-bold leading-tight">{title}</span>
    <span className="text-muted">{text}</span>
  </label>
);

export default function Appointment() {
  const wanted = useMemo(() => {
    const query = new URLSearchParams(location.search);
    const doctor = doctors.find((entry) => entry.id === query.get('doctor'));
    const department = departments.find((entry) => entry.id === (doctor?.department ?? query.get('department')));
    return { doctor: doctor?.id ?? '', department: department?.id ?? '' };
  }, []);
  const [step, setStep] = useState(wanted.doctor ? 2 : wanted.department ? 1 : 0);
  const [department, setDepartment] = useState(wanted.department);
  const [doctorId, setDoctorId] = useState(wanted.doctor);
  const [time, setTime] = useState('');
  const [week, setWeek] = useState(0);
  const [person, setPerson] = useState({ name: '', phone: '', first: 'yes' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = true;
  }, [step, done]);

  const place = departments.find((entry) => entry.id === department);
  const doctor = doctors.find((entry) => entry.id === doctorId);
  const team = doctors.filter((entry) => entry.department === department);

  const days = useMemo(() => {
    if (!doctor) return [];
    const now = new Date();
    return Array.from({ length: 35 }, (_, index) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + index + 1))
      .filter((date) => doctor.days.includes(date.getDay()))
      .map((date) => ({ date, hours: hoursOf(doctor.id, date) }));
  }, [doctor]);
  const shown = days.slice(week * 3, week * 3 + 3);
  const [chosenDay, chosenHour] = time.split('|');
  const label = time ? `${new Date(chosenDay).toLocaleDateString('en-GB', long)}, ${chosenHour}` : '';

  const next = (event: FormEvent) => {
    event.preventDefault();
    const wrong: Record<string, string> = {};
    if (step === 0 && !department) wrong.step = 'Choose a department to go on.';
    if (step === 1 && !doctorId) wrong.step = 'Choose a doctor to go on.';
    if (step === 2 && !time) wrong.step = 'Choose an hour to go on.';
    if (step === 3) {
      if (!person.name.trim()) wrong.name = 'Write the name of the patient.';
      if (!/^\+?[\d\s()-]{6,}$/.test(person.phone)) wrong.phone = 'Write a phone number with at least six digits.';
    }
    setErrors(wrong);
    if (wrong.name || wrong.phone) return document.getElementById(wrong.name ? 'a-name' : 'a-phone')?.focus();
    if (Object.keys(wrong).length) return;
    if (step === 3) setDone(true);
    else setStep(step + 1);
  };

  const summary: [string, ReactNode][] = [
    ['Department', place ? `${place.name}, ${floorName(place.floor).toLowerCase()}` : 'Not chosen yet'],
    ['Doctor', doctor ? `${doctor.name}, room ${doctor.room}` : 'Not chosen yet'],
    ['Hour', label || 'Not chosen yet'],
  ];

  if (done) {
    return (
      <div className="lead" style={{ '--l': `var(--${place?.line})` } as CSSProperties}>
        <h2 ref={heading} tabIndex={-1}>All four steps are done</h2>
        <p className="mt-5 max-w-xl text-xl">No appointment was made and nothing was sent: this is a template. In a real clinic you would now get a message with this plan.</p>
        <dl className="mt-8 max-w-xl">{summary.map(([name, value]) => <div key={name} className="grid gap-x-6 border-t border-line py-3 text-xl sm:grid-cols-[9rem_1fr]"><dt className="text-muted">{name}</dt><dd className="font-bold">{value}</dd></div>)}</dl>
        <button type="button" className="btn mt-8" onClick={() => { setDone(false); setStep(0); setDepartment(''); setDoctorId(''); setTime(''); }}>Start again</button>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[1.8fr_1fr]">
      <form noValidate onSubmit={next}>
        <ol className="flex flex-wrap gap-x-6 gap-y-1" aria-label="Steps">
          {steps.map((name, index) => (
            <li key={name} aria-current={index === step ? 'step' : undefined} className={index === step ? 'font-extrabold' : 'text-muted'}>
              {index < step ? <button type="button" className="link min-h-8" onClick={() => setStep(index)}>{name}<span className="sr-only">, change</span></button> : <span className="inline-flex min-h-8 items-center">{name}</span>}
            </li>
          ))}
        </ol>
        <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">{steps.map((name, index) => <i key={name} className="h-2.5" style={{ background: index <= step ? `var(--${place?.line ?? 'brand'})` : 'var(--line)' }} />)}</div>

        <h2 ref={heading} tabIndex={-1} className="mt-9">{['Which department?', 'Who would you like to see?', 'When does it suit you?', 'Who is coming?'][step]}</h2>
        <p className="mt-3 min-h-7 font-semibold text-[var(--error)]" role="alert">{errors.step}</p>

        {step === 0 && (
          <fieldset className="grid gap-3 sm:grid-cols-2"><legend className="sr-only">Department</legend>
            {departments.map((entry) => <Choice key={entry.id} name="department" value={entry.id} checked={department === entry.id} line={entry.line} side={entry.room} title={entry.name} text={entry.short} onPick={(value) => { setDepartment(value); setDoctorId(''); setTime(''); }} />)}
          </fieldset>
        )}
        {step === 1 && (
          <fieldset className="grid gap-3"><legend className="sr-only">Doctor</legend>
            {team.map((entry) => <Choice key={entry.id} name="doctor" value={entry.id} checked={doctorId === entry.id} line={place?.line ?? 'brand'} side={entry.room} title={entry.name} text={`${entry.focus}. Speaks ${entry.languages.join(' and ')}.`} onPick={(value) => { setDoctorId(value); setTime(''); setWeek(0); }} />)}
          </fieldset>
        )}
        {step === 2 && (
          <div>
            <div className="mb-6 flex flex-wrap gap-3">
              <button type="button" className="btn btn--line !min-h-11 disabled:opacity-40" disabled={week === 0} onClick={() => setWeek(week - 1)}>Earlier days</button>
              <button type="button" className="btn btn--line !min-h-11 disabled:opacity-40" disabled={(week + 1) * 3 >= days.length} onClick={() => setWeek(week + 1)}>Later days</button>
            </div>
            <div className="grid gap-7" aria-live="polite">
              {shown.map(({ date, hours }) => (
                <fieldset key={date.toDateString()} className="border-t border-line pt-4">
                  <legend className="float-left w-full pb-3 text-xl font-bold">{date.toLocaleDateString('en-GB', long)}</legend>
                  <div className="clear-both flex flex-wrap gap-2">
                    {hours.length ? hours.map((hour) => { const value = `${date.toDateString()}|${hour}`; return <label key={hour} className="slot tabular-nums"><input type="radio" name="time" value={value} checked={time === value} onChange={() => setTime(value)} />{hour}</label>; }) : <p className="text-muted">No free hours on this day.</p>}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="form max-w-xl">
            <div className="field"><label htmlFor="a-name">Name of the patient</label><input id="a-name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby="a-name-error" value={person.name} onChange={(event) => setPerson({ ...person, name: event.target.value })} /><p className="field__error" id="a-name-error">{errors.name}</p></div>
            <div className="field"><label htmlFor="a-phone">Phone</label><input id="a-phone" type="tel" autoComplete="tel" required aria-invalid={Boolean(errors.phone)} aria-describedby="a-phone-error" value={person.phone} onChange={(event) => setPerson({ ...person, phone: event.target.value })} /><p className="field__error" id="a-phone-error">{errors.phone}</p></div>
            <fieldset><legend className="mb-2 font-semibold">First time here?</legend><div className="flex gap-2">{['yes', 'no'].map((value) => <label key={value} className="tick"><input type="radio" name="first" value={value} checked={person.first === value} onChange={() => setPerson({ ...person, first: value })} />{value === 'yes' ? 'Yes' : 'No, I have been'}</label>)}</div></fieldset>
          </div>
        )}

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button type="submit" className="btn">{step === 3 ? 'Ask for this appointment' : `Go on to ${['the doctor', 'the hour', 'your details'][step]}`}</button>
          {step > 0 && <button type="button" className="btn btn--line" onClick={() => setStep(step - 1)}>Back</button>}
        </div>
        <p className="mt-5 text-muted">This is a template: the hours are made up, nothing is sent and nothing is stored.</p>
      </form>

      <aside className="rounded-md border-t-[9px] bg-surface p-6 lg:sticky lg:top-6" style={{ borderColor: `var(--${place?.line ?? 'brand'})` }} aria-label="Your appointment">
        <h2 className="!text-2xl">Your appointment</h2>
        <dl className="mt-4">{summary.map(([name, value]) => <div key={name} className="border-t border-line py-3"><dt className="text-muted">{name}</dt><dd className="font-bold">{value}</dd></div>)}</dl>
        <p className="border-t border-line pt-3 text-muted">Rather talk to somebody? Call <a className="link text-ink" href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>.</p>
      </aside>
    </div>
  );
}
