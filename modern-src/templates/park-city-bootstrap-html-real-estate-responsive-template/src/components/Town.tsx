/* The drawing of the town: blocks, parks, river, bridges and the names. It is also used without any script. */
import type { ReactNode } from 'react';
import { at, blocks, lawns, places, spans, stream, trees } from '../lib/city';

interface Props { children?: ReactNode; label: string; strong?: string; place?: string; box?: string }
export default function Town({ children, label, strong, place, box = '0 0 1200 900' }: Props) {
  return (
    <svg className="town" viewBox={box} role="img" aria-label={label}>
      <rect className="town__land" x="-200" y="-200" width="1600" height="1300" />
      {blocks.map((block) => <polygon key={block.points} className={`town__block town__block--${block.kind}`} points={block.points} />)}
      {lawns.map((lawn) => <g key={lawn.id} className="town__park" data-off={Boolean(strong) && strong !== lawn.id}>{lawn.cells.map((points) => <polygon key={points} points={points} />)}</g>)}
      <path className="town__quay" d={stream} />
      <path className="town__river" d={stream} />
      {spans.map(([[ax, ay], [bx, by]]) => <path key={ax} className="town__bridge" d={`M${ax} ${ay}L${bx} ${by}`} />)}
      {trees.map((tree) => <g key={`${tree.x}-${tree.y}`}><circle className={tree.kind === 2 ? 'town__bush' : 'town__tree'} cx={tree.x} cy={tree.y} r={tree.size} /><circle className={tree.kind === 2 ? 'town__bush' : 'town__leaf'} cx={tree.x - 3} cy={tree.y - 3} r={tree.size * 0.5} /></g>)}
      {children}
      {places.map((entry) => { const [x, y] = at(entry.at); return <g key={entry.id} className="town__place" data-on={place === entry.id}><rect x={x - 9} y={y - 9} width="18" height="18" /><text x={x > 1080 ? x + 12 : x} y={y - 18} style={{ textAnchor: x > 1080 ? 'end' : 'middle' }}>{entry.name}</text></g>; })}
    </svg>
  );
}
