/* The search: the filters, the map with the homes that fit, and the list sorted by minutes. */
import { useEffect, useMemo, useState } from 'react';
import { at, nearest, places, route, toPlace } from '../lib/city';
import { cost, homes, money, roomsOf } from '../site.config';
import Facade from './Facade';
import Town from './Town';

const limits = { buy: { min: 180000, max: 420000, step: 5000 }, rent: { min: 700, max: 1600, step: 20 } };
type Deal = keyof typeof limits;

export default function Finder() {
  const [deal, setDeal] = useState<Deal>('buy');
  const [budget, setBudget] = useState({ buy: 420000, rent: 1600 });
  const [rooms, setRooms] = useState(1);
  const [walk, setWalk] = useState(10);
  const [daily, setDaily] = useState('station');
  const [chosen, setChosen] = useState('quay-7');

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const known = query.get('deal');
    if (known === 'buy' || known === 'rent') setDeal(known);
    if (places.some((place) => place.id === query.get('to'))) setDaily(query.get('to')!);
  }, []);

  const place = places.find((entry) => entry.id === daily)!;
  const all = useMemo(() => homes.map((home) => ({ home, park: nearest(home.at)[0], minutes: toPlace(home.at, place.at) })), [place]);
  const fits = all
    .filter(({ home, park }) => home.deal === deal && home.price <= budget[deal] && home.rooms >= rooms && park.minutes <= walk)
    .sort((one, two) => one.minutes + one.park.minutes - two.minutes - two.park.minutes);
  const now = fits.find(({ home }) => home.id === chosen) ?? fits[0];
  const change = (next: Deal) => { setDeal(next); setChosen(''); };

  return (
    <div className="finder">
      <div className="finder__side">
        <h1>How far is the next tree?</h1>
        <form className="finder__form" onSubmit={(event) => event.preventDefault()}>
          <fieldset className="finder__deal"><legend className="sr-only">Buy or rent</legend>{(['buy', 'rent'] as Deal[]).map((entry) => <label key={entry} className="tab"><input type="radio" name="deal" checked={deal === entry} onChange={() => change(entry)} /><span>{entry === 'buy' ? 'Buy' : 'Rent'}</span></label>)}</fieldset>
          <div className="ask"><label htmlFor="walk">To a park at most <output>{walk} min</output></label><input id="walk" type="range" min="1" max="10" value={walk} onChange={(event) => setWalk(Number(event.target.value))} aria-valuetext={`${walk} minutes`} /></div>
          <div className="ask"><label htmlFor="budget">{deal === 'buy' ? 'Up to' : 'Up to, a month'} <output>{money(budget[deal])}</output></label><input id="budget" type="range" {...limits[deal]} value={budget[deal]} onChange={(event) => setBudget({ ...budget, [deal]: Number(event.target.value) })} aria-valuetext={money(budget[deal])} /></div>
          <div className="ask"><label htmlFor="daily">Every day I go to</label><span className="field__select"><select id="daily" value={daily} onChange={(event) => setDaily(event.target.value)}>{places.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></span></div>
          <div className="ask"><label htmlFor="rooms">Rooms</label><span className="field__select"><select id="rooms" value={rooms} onChange={(event) => setRooms(Number(event.target.value))}>{[1, 2, 3, 4].map((entry) => <option key={entry} value={entry}>{entry === 1 ? 'Any number' : `${entry} or more`}</option>)}</select></span></div>
        </form>
      </div>
      <div className="finder__map">
        <Town label={`Map of the town with ${fits.length} homes`} place={daily}>
          {now && <><path className="town__way" d={route(now.home.at, place.at)} /><path className="town__way town__way--park" d={route(now.home.at, now.park.gate)} /></>}
        </Town>
        <ul className="pins" aria-label="Homes on the map">
          {all.filter(({ home }) => home.deal === deal).map(({ home }) => {
            const [x, y] = at(home.at);
            const fit = fits.some((entry) => entry.home.id === home.id);
            return <li key={home.id} style={{ left: `${x / 12}%`, top: `${y / 9}%` }}>{fit ? <button type="button" aria-pressed={now?.home.id === home.id} onClick={() => setChosen(home.id)}><span className="sr-only">{home.street}, </span>{home.deal === 'buy' ? `${Math.round(home.price / 1000)}k` : home.price}</button> : <i />}</li>;
          })}
        </ul>
        {now && (
          <article className="now" aria-live="polite">
            <Facade home={now.home} />
            <div>
              <h2>{now.home.street}</h2>
              <p>{cost(now.home)}, {roomsOf(now.home.rooms)}, {now.home.size} m²</p>
              <p className="now__walk"><b>{now.park.minutes} min</b> {now.park.park.name}<br /><b>{now.minutes} min</b> {place.name}</p>
              <a className="btn" href={`${now.home.id}.html`}>See it</a>
            </div>
          </article>
        )}
      </div>
      <div className="finder__list">
        <p className="finder__count" role="status">{fits.length === 0 ? 'Nothing fits. Walk a minute more?' : fits.length === 1 ? '1 home fits' : `${fits.length} homes fit, the shortest day first`}</p>
        <ol>
          {fits.map(({ home, park, minutes }) => (
            <li key={home.id} data-on={now?.home.id === home.id}>
              <Facade home={home} />
              <div><h3><a href={`${home.id}.html`}>{home.street}</a></h3><p>{roomsOf(home.rooms)}, {home.size} m², floor {home.floor} of {home.floors}</p></div>
              <p className="finder__mins"><b>{park.minutes}</b> min to {park.park.name}<br /><b>{minutes}</b> min to {place.name}</p>
              <p className="finder__price">{cost(home)}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
