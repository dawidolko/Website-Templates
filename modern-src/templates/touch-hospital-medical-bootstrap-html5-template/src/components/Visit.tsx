/* "Can I visit now?": the ward, the day and the hour give a plain yes or no with the reason. */
import { useEffect, useState, type CSSProperties } from 'react';
import { clock, floors, sign } from '../site.config';
import { answer, hoursOf } from '../lib/visit';
import { beasts } from '../lib/beasts';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const wards = floors.filter((floor) => floor.level !== 0 && floor.level !== 6 && floor.level !== -1);

export default function Visit() {
  const [id, setId] = useState('flamingo');
  const [weekday, setWeekday] = useState(3);
  const [hour, setHour] = useState(15);
  const [guests, setGuests] = useState(1);
  const [child, setChild] = useState(false);
  const [cold, setCold] = useState(false);

  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('ward');
    if (wards.some((ward) => ward.id === wanted)) setId(wanted!);
  }, []);
  const now = () => {
    const date = new Date();
    setWeekday(date.getDay());
    setHour(Math.min(Math.max(date.getHours() + Math.floor(date.getMinutes() / 30) / 2, 6), 22));
  };

  const floor = wards.find((ward) => ward.id === id)!;
  const { ok, reasons } = answer(floor, weekday, hour, child, cold, guests);
  const [from, to] = hoursOf(floor, weekday);
  return (
    <div className="can floor" style={{ '--l': floor.light, '--d': floor.deep } as CSSProperties}>
      <form className="can__form" onSubmit={(event) => event.preventDefault()}>
        <fieldset className="can__wards">
          <legend>Whom are you visiting?</legend>
          {wards.map((ward) => (
            <label key={ward.id} style={{ '--l': ward.light, '--d': ward.deep } as CSSProperties}><input type="radio" name="ward" checked={ward.id === id} onChange={() => setId(ward.id)} /><span className="panel__dot">{sign(ward.level)}</span><span>{ward.name}</span></label>
          ))}
        </fieldset>
        <div className="can__when">
          <div className="field"><label htmlFor="weekday">Day</label><span className="field__select"><select id="weekday" value={weekday} onChange={(event) => setWeekday(Number(event.target.value))}>{days.map((name, index) => <option key={name} value={index}>{name}</option>)}</select></span></div>
          <button type="button" className="btn btn--line" onClick={now}>Right now</button>
        </div>
        <div>
          <label className="can__hour" htmlFor="hour"><span>Time</span><output htmlFor="hour">{clock(hour)}</output></label>
          <div className="can__track" style={{ '--from': (from - 6) / 16, '--to': (to - 6) / 16 } as CSSProperties}><input id="hour" type="range" min="6" max="22" step="0.5" value={hour} aria-valuetext={clock(hour)} onChange={(event) => setHour(Number(event.target.value))} /></div>
        </div>
        <div className="can__more">
          <div className="can__guests"><span id="guests">How many of you?</span><button type="button" aria-label="One less" disabled={guests < 2} onClick={() => setGuests(guests - 1)}>−</button><output aria-labelledby="guests">{guests}</output><button type="button" aria-label="One more" disabled={guests > 5} onClick={() => setGuests(guests + 1)}>+</button></div>
          <label className="tick"><input type="checkbox" checked={child} onChange={(event) => setChild(event.target.checked)} /> A child under 12 is coming</label>
          <label className="tick"><input type="checkbox" checked={cold} onChange={(event) => setCold(event.target.checked)} /> One of us has a cold</label>
        </div>
      </form>
      <div className="can__say" role="status">
        <p className="can__word">{ok ? 'Yes' : 'No'}</p>
        <ul>{reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
        <svg className="beast" viewBox="0 0 400 400" fill="var(--beast)" aria-hidden="true" dangerouslySetInnerHTML={{ __html: beasts[floor.id] }} />
      </div>
    </div>
  );
}
