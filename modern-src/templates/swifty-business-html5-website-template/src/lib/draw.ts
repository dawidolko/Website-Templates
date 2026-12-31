/* The van seen from behind and above, open at the side, with everything in it. 100 units are a metre. */
import { ordered, type Placed, type Van } from './pack';

const cos = Math.cos(Math.PI / 6);
const at = (x: number, y: number, z: number) => [(x - y) * cos * 100, ((x + y) * 0.5 - z) * 100] as const;
const flat = (...points: (readonly [number, number, number])[]) => `M${points.map(([x, y, z]) => at(x, y, z).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`;
const side = (y: number) => { const [e, f] = at(0, y, 0); return `matrix(${cos * 100} 50 0 -100 ${e} ${f})`; };
const wheel = (x: number, y: number) => `<g transform="${side(y)}"><circle class="tyre" cx="${x}" cy="-.42" r=".4"/><circle class="rim" cx="${x}" cy="-.42" r=".2"/></g>`;

export const van = ({ long: L, wide: W, high: H }: Van, name: string) => {
  const ribs = Array.from({ length: Math.floor(L / 0.6) }, (_, index) => (index + 1) * 0.6).map((x) => `M${at(x, 0, 0).join(' ')}L${at(x, 0, H).join(' ')}`).join('');
  const nose = Math.min(1.75, H * 0.85);
  const cab: [number, number][] = [[-0.06, -0.35], [-0.06, nose + 0.1], [-0.75, nose + 0.1], [-1.15, nose * 0.6], [-1.6, nose * 0.48], [-1.66, -0.35]];
  const face = cab.map(([x, z]) => [x, W, z] as const);
  const tops = cab.slice(1, -1).slice(0, -1).map(([x, z], index) => { const [x2, z2] = cab[index + 2]!; return `<path class="cab cab--${index}" d="${flat([x, 0, z], [x2, 0, z2], [x2, W, z2], [x, W, z])}"/>`; });
  return {
    back: `<path class="ground" d="${flat([-1.9, -0.25, -0.82], [L + 0.5, -0.25, -0.82], [L + 0.5, W + 0.5, -0.82], [-1.9, W + 0.5, -0.82])}"/>
      ${wheel(L - 0.75, 0.3)}
      ${tops.reverse().join('')}
      <path class="cab cab--side" d="${flat(...face)}"/>
      <path class="glass" d="${flat([-0.28, W, nose - 0.05], [-0.74, W, nose - 0.05], [-1.04, W, nose * 0.64], [-0.28, W, nose * 0.64])}"/>
      <g transform="${side(W)}"><text class="name" transform="translate(-.86 .1) scale(.0036 -.0036)" text-anchor="middle">${name}</text></g>
      ${wheel(-0.85, W)}
      <path class="wall" d="${flat([0, 0, 0], [0, W, 0], [0, W, H], [0, 0, H])}"/><path class="wall wall--far" d="${flat([0, 0, 0], [L, 0, 0], [L, 0, H], [0, 0, H])}"/><path class="rib" d="${ribs}"/>
      <path class="floor" d="${flat([0, 0, 0], [L, 0, 0], [L, W, 0], [0, W, 0])}"/>`,
    front: `<path class="sill" d="${flat([0, W, 0], [L, W, 0], [L, W, -0.3], [0, W, -0.3])}"/><path class="sill sill--rear" d="${flat([L, 0, 0], [L, W, 0], [L, W, -0.3], [L, 0, -0.3])}"/>
      ${wheel(L - 0.75, W)}
      <path class="frame" d="M${at(0, W, 0).join(' ')}L${at(0, W, H).join(' ')}L${at(L, W, H).join(' ')}L${at(L, W, 0).join(' ')}M${at(L, W, H).join(' ')}L${at(L, 0, H).join(' ')}L${at(L, 0, 0).join(' ')}M${at(L, 0, H).join(' ')}L${at(0, 0, H).join(' ')}L${at(0, W, H).join(' ')}"/>`,
    view: [at(-1.7, W, 0)[0] - 45, at(0, 0, H)[1] - 60, at(L, 0, 0)[0] - at(-1.7, W, 0)[0] + 110, at(L + 0.5, W + 0.5, -0.82)[1] - at(0, 0, H)[1] + 80].map((n) => n.toFixed(0)).join(' '),
  };
};

export const boxes = (placed: Placed[], old: Set<string>) =>
  ordered(placed).map(({ key, thing, x, y, z, l, w, h }) => {
    const [e, f] = at(x, y + w, z);
    const [g, i] = at(x + l, y + w, z);
    const text = (size: number, matrix: string) => {
      const scale = Math.min(0.0045, (size * 0.84) / (thing.label.length * 27)).toFixed(4);
      return size > 0.44 && h > 0.3 ? `<g transform="${matrix}"><text transform="translate(${size / 2} ${h / 2 - 0.05}) scale(${scale} -${scale})" text-anchor="middle">${thing.label}</text></g>` : '';
    };
    return `<g class="thing thing--${thing.kind}${old.has(key) ? '' : ' thing--new'}">
      <path class="top" d="${flat([x, y, z + h], [x + l, y, z + h], [x + l, y + w, z + h], [x, y + w, z + h])}"/>
      <path class="left" d="${flat([x, y + w, z], [x + l, y + w, z], [x + l, y + w, z + h], [x, y + w, z + h])}"/>
      <path class="right" d="${flat([x + l, y, z], [x + l, y + w, z], [x + l, y + w, z + h], [x + l, y, z + h])}"/>
      ${text(l, `matrix(${cos * 100} 50 0 -100 ${e.toFixed(1)} ${f.toFixed(1)})`)}${thing.kind === 'box' ? '' : text(w, `matrix(${cos * 100} -50 0 -100 ${g.toFixed(1)} ${i.toFixed(1)})`)}</g>`;
  }).join('');
