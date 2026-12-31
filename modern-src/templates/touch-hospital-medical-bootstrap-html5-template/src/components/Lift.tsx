/*
 * The lift on the start page. A pressed button closes the doors, the number runs to the floor and
 * the doors open there. With reduced motion the floor changes at once.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { beasts } from '../lib/beasts';
import { floors, sign, spoken, start } from '../site.config';

const first = floors.find((floor) => floor.id === start)!;

export default function Lift() {
  const [floor, setFloor] = useState(first);
  const [level, setLevel] = useState(first.level);
  const [shut, setShut] = useState(false);
  const [text, setText] = useState('');
  const target = useRef(first);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const found = useMemo(() => {
    const word = text.trim().toLowerCase();
    if (word.length < 2) return [];
    return floors.filter((entry) => `${entry.name} ${entry.animal} ${entry.words}`.toLowerCase().split(' ').some((part) => part.startsWith(word)));
  }, [text]);

  const go = (next: typeof first) => {
    target.current = next;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFloor(next);
      setLevel(next.level);
      return;
    }
    if (shut || next.id === floor.id) return;
    setShut(true);
    let now = level;
    const tick = () => {
      if (now === target.current.level) {
        setFloor(target.current);
        timer.current = window.setTimeout(() => setShut(false), 180);
        return;
      }
      now += Math.sign(target.current.level - now);
      setLevel(now);
      timer.current = window.setTimeout(tick, 210);
    };
    timer.current = window.setTimeout(tick, 560);
  };

  const up = target.current.level >= level;
  return (
    <section className="lift floor" data-shut={shut} style={{ '--l': floor.light, '--d': floor.deep } as CSSProperties}>
      <div className="lift__wall">
        <p className="lift__digit" aria-hidden="true">{sign(floor.level)}</p>
        <svg className="beast lift__beast" viewBox="0 0 400 400" fill="var(--beast)" aria-hidden="true" dangerouslySetInnerHTML={{ __html: beasts[floor.id] }} />
      </div>
      <div className="lift__here">
        <h2>{floor.name}</h2>
        <p>{floor.text}</p>
        <a className="btn" href={`wards.html#${floor.id}`}>Hours and phone</a>
      </div>
      <div className="lift__door" aria-hidden="true" />
      <div className="lift__door lift__door--right" aria-hidden="true" />
      <div className="lift__ask">
        <h1>Which floor?</h1>
        <label htmlFor="about">What is it about?</label>
        <input id="about" type="search" value={text} placeholder="knee, baby, x-ray" autoComplete="off" onChange={(event) => setText(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && found[0] && go(found[0])} />
        <p role="status" className="lift__found">{text.trim().length > 1 && (found.length ? `Press ${found.map((entry) => `${sign(entry.level)}, ${entry.name.toLowerCase()}`).join(' or ')}.` : 'We do not know that word. The desk on the ground floor does.')}</p>
      </div>
      <div className="panel" role="group" aria-label="Floors">
        <p className="panel__now" aria-hidden="true"><i data-up={up} data-on={shut} />{sign(level)}</p>
        <ul>
          {floors.map((entry) => (
            <li key={entry.id}>
              <button type="button" aria-pressed={(shut ? target.current.id : floor.id) === entry.id} data-hint={found.includes(entry)} onClick={() => go(entry)} style={{ '--l': entry.light, '--d': entry.deep } as CSSProperties}>
                <span className="panel__dot">{sign(entry.level)}</span>
                <span className="panel__name">{entry.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status">{shut ? '' : `Floor ${spoken(floor.level)}, ${floor.animal}: ${floor.name}`}</p>
      </div>
    </section>
  );
}
