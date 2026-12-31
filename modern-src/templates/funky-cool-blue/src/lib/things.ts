/*
 * Draws the things that are laid on the paper, as SVG around the point 0,0 and about 200 high.
 * They are written once into every page as symbols, so scripts only have to point at them.
 */
const n = (value: number) => Number(value.toFixed(1));
const at = (x: number, y: number, angle: number, far: number) => [n(x + Math.cos(angle) * far), n(y + Math.sin(angle) * far)] as const;

const leaf = (x: number, y: number, angle: number, long: number, wide: number) => {
  const [ex, ey] = at(x, y, angle, long);
  const [ax, ay] = at(x, y, angle - 0.55, long * 0.55);
  const [bx, by] = at(x, y, angle + 0.55, long * 0.55);
  return `M${n(x)} ${n(y)}Q${n(ax + Math.cos(angle - 1.57) * wide)} ${n(ay + Math.sin(angle - 1.57) * wide)} ${ex} ${ey}Q${n(bx + Math.cos(angle + 1.57) * wide)} ${n(by + Math.sin(angle + 1.57) * wide)} ${n(x)} ${n(y)}`;
};

const fern = () => {
  let path = '';
  let lines = 'M4 112C-2 60 8 0 0-104';
  for (let k = 0; k < 15; k += 1) {
    const t = k / 15;
    const y = 72 - t * 172;
    const x = Math.sin(t * 5) * 3;
    const long = 66 * Math.sin(Math.PI * Math.min(1, 0.22 + t * 0.78)) ** 0.8 * (1 - t * 0.35) + 4;
    for (const side of [-1, 1]) {
      const angle = -Math.PI / 2 + side * (1.12 - t * 0.3);
      const [ex, ey] = at(x, y, angle, long);
      lines += `M${n(x)} ${n(y)}L${ex} ${ey}`;
      const count = Math.max(2, Math.round(long / 8.5));
      for (let j = 1; j <= count; j += 1) {
        const [px, py] = at(x, y, angle, (long * j) / count);
        const small = 11.5 * (1 - (j / count) * 0.62);
        path += leaf(px, py, angle - 0.95, small, 1.2) + leaf(px, py, angle + 0.95, small, 1.2);
      }
    }
  }
  return `<path d="${path}"/><path d="${lines}" fill="none" stroke="currentColor" stroke-width="2"/>`;
};

const feather = () =>
  `<path d="M0 112C-3 90-3 76-2 66C-30 58-37 22-30-16l12 5-9-14C-22-62-10-92 6-108C26-84 32-50 28-22L15-15l12 3C26 8 22 26 18 36L8 32l7 10C10 56 4 64 2 66c1 14 2 30 2 46z" opacity=".78"/><path d="M1 112C-2 40 2-40 6-104" fill="none" stroke="currentColor" stroke-width="3.500"/>${Array.from({ length: 13 }, (_, k) => `<path d="M${n(1 + k * 0.3)} ${58 - k * 12}l-24-20M${n(1 + k * 0.3)} ${58 - k * 12}l21-20" stroke="currentColor" stroke-width="1.200" fill="none"/>`).join('')}`;

const ginkgo = () => {
  const ribs = Array.from({ length: 19 }, (_, k) => {
    const [x, y] = at(0, 22, -Math.PI / 2 + (k - 9) * 0.128, 92 - Math.abs(k - 9) * 0.9);
    return `M0 22L${x} ${y}`;
  }).join('');
  return `<path d="M0 26C-24 14-62 6-84-10C-88-44-58-72-34-76C-22-79-12-74-4-68L0-22 6-70C22-82 44-76 60-62C78-46 90-26 84-8C60 6 24 14 0 26z" opacity=".72"/><path d="${ribs}" stroke="currentColor" stroke-width="1.600" fill="none"/><path d="M0 24C3 50-4 80 8 108" stroke="currentColor" stroke-width="4" fill="none"/>`;
};

const clock = () => {
  let path = '';
  let dots = '';
  for (let k = 0; k < 52; k += 1) {
    const ring = [58, 50, 39, 26][k % 4]!;
    const angle = k * 2.39996;
    const [x, y] = at(0, -46, angle, ring);
    path += `M0-46L${x} ${y}`;
    for (let j = -3; j <= 3; j += 1) {
      const [tx, ty] = at(x, y, angle + j * 0.36, 10);
      path += `M${x} ${y}L${tx} ${ty}`;
    }
    dots += `M${n(Math.cos(angle) * 10)} ${n(-46 + Math.sin(angle) * 10)}h.1`;
  }
  return `<path d="${path}" stroke="currentColor" stroke-width="1" fill="none" opacity=".9"/><path d="${dots}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cy="-46" r="8"/><path d="M0-40C4 20-8 60 3 112" stroke="currentColor" stroke-width="4.500" fill="none"/>`;
};

const key = () =>
  '<path fill-rule="evenodd" d="M0-104a34 34 0 0 1 10 66.500V-30h7v9h-7V76h26v14H26v10H14V90h-4v14h-20V-21h-7v-9h7v-7.500A34 34 0 0 1 0-104zm0 15a19 19 0 1 0 .1 0z"/>';

const scissors = () =>
  '<g fill-rule="evenodd"><path d="M-7 8C-2-30 10-78 22-108C27-74 18-30 7 6L-18 52A25 25 0 1 1-34 46zM-37 58a14 14 0 1 0 .1 0z"/><path d="M7 8C2-30-10-78-22-108C-27-74-18-30-7 6L18 52A25 25 0 1 0 34 46zM37 58a14 14 0 1 1-.1 0z"/></g><circle r="3" cy="4" fill="#0000" stroke="#0004" stroke-width="2"/>';

const doily = () => {
  const ring = (count: number, far: number, r: number) =>
    Array.from({ length: count }, (_, k) => {
      const [x, y] = at(0, 0, (k * Math.PI * 2) / count, far);
      return `M${n(x - r)} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
    }).join('');
  const petals = (count: number, from: number, to: number, wide: number) =>
    Array.from({ length: count }, (_, k) => {
      const angle = (k * Math.PI * 2) / count;
      const [x, y] = at(0, 0, angle, from);
      return leaf(x, y, angle, to - from, wide);
    }).join('');
  return `<path fill-rule="evenodd" d="${ring(1, 0, 80)}${ring(24, 71, 5)}${petals(12, 34, 63, 3)}${ring(12, 25, 3.5)}${petals(6, 5, 20, 1)}"/><path d="${ring(24, 86, 9)}" fill="none" stroke="currentColor" stroke-width="4"/>`;
};

const specs = () =>
  '<g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"><circle cx="-46" cy="0" r="33"/><circle cx="46" cy="0" r="33"/><path d="M-14-8q14-12 28 0M-78-8l-8-10 26-44M78-8l8-10-26-44"/></g><g opacity=".22"><circle cx="-46" cy="0" r="30"/><circle cx="46" cy="0" r="30"/></g>';

export const drawings: Record<string, string> = { fern: fern(), feather: feather(), ginkgo: ginkgo(), clock: clock(), key: key(), scissors: scissors(), doily: doily(), specs: specs() };

/* The coat of paint on the paper: brushed by hand, so its edge is never straight. */
export const coat = (() => {
  let seed = 17;
  const dice = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points: string[] = [];
  for (let x = 16; x <= 284; x += 9) points.push(`${x} ${n(16 - dice() * 9)}`);
  for (let y = 16; y <= 384; y += 26) points.push(`${n(284 + dice() * 5)} ${y}`);
  for (let x = 284; x >= 16; x -= 9) points.push(`${x} ${n(384 + dice() * 10)}`);
  for (let y = 384; y >= 16; y -= 26) points.push(`${n(16 - dice() * 5)} ${y}`);
  return `M${points.join('L')}z`;
})();
