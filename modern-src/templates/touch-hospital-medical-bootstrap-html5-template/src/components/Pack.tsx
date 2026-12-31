/* The packing list. Ticks and own lines are kept on this device, and the list can be printed. */
import { useEffect, useState, type FormEvent } from 'react';
import { pack } from '../site.config';

const key = 'touch-pack';
type State = { done: string[]; own: string[] };

export default function Pack() {
  const [state, setState] = useState<State>({ done: [], own: [] });
  const [text, setText] = useState('');

  useEffect(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(key) ?? 'null');
      if (Array.isArray(kept?.done) && Array.isArray(kept?.own)) setState(kept);
    } catch {
      /* A broken or blocked store means an empty list. */
    }
  }, []);
  const keep = (next: State) => {
    setState(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* The list then lasts until the page is left. */
    }
  };
  const turn = (item: string) => keep({ ...state, done: state.done.includes(item) ? state.done.filter((entry) => entry !== item) : [...state.done, item] });
  const add = (event: FormEvent) => {
    event.preventDefault();
    const item = text.trim();
    if (item && !state.own.includes(item)) keep({ ...state, own: [...state.own, item] });
    setText('');
  };

  const groups = [...pack, { id: 'own', name: 'Your own', items: state.own }];
  const all = groups.flatMap((group) => group.items);
  const count = all.filter((item) => state.done.includes(item)).length;
  return (
    <div className="pack">
      <p className="pack__count" role="status"><strong>{count}</strong> of {all.length} in the bag</p>
      <div className="pack__bar" aria-hidden="true">{all.map((item, index) => <i key={item} data-on={index < count} />)}</div>
      <div className="pack__groups">
        {groups.map((group) => (
          <fieldset key={group.id}>
            <legend>{group.name}</legend>
            {group.items.map((item) => <label key={item} className="tick"><input type="checkbox" checked={state.done.includes(item)} onChange={() => turn(item)} /><span>{item}</span></label>)}
            {group.id === 'own' && (
              <form className="pack__add" onSubmit={add}><label className="sr-only" htmlFor="own">Something of your own</label><input id="own" value={text} maxLength={60} placeholder="The good pillow" onChange={(event) => setText(event.target.value)} /><button type="submit" className="btn">Add</button></form>
            )}
          </fieldset>
        ))}
      </div>
      <p className="pack__end"><button type="button" className="btn btn--line" onClick={() => print()}>Print the list</button><button type="button" className="link" onClick={() => keep({ done: [], own: [] })}>Start again</button></p>
    </div>
  );
}
