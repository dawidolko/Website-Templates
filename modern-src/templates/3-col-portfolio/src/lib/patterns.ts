/*
 * The nine repeats. Each is one tile with its size; the colours come from the variables --p0 (ground) to --p3,
 * so one drawing serves every colourway. `around` repeats what sticks out over an edge.
 */
/** The eight neighbours of a tile: whatever sticks out over an edge comes in again on the other side. */
export const around = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]] as [number, number][];

export interface Tile { width: number; height: number; draw: string }

const at = (x: number, y: number, draw: string, turn = 0, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip} 1)">${draw}</g>`;
const [p0, p1, p2, p3] = ['var(--p0)', 'var(--p1)', 'var(--p2)', 'var(--p3)'];

const leaf = `<path d="M0 0Q14-40 62-40 54 6 0 0z" fill="${p2}"/><path d="M4-3Q28-14 50-32" stroke="${p0}" stroke-width="3" fill="none"/>`;
const lemon = `${at(-40, -10, leaf, -60)}${at(-44, 0, leaf, -150)}<path d="M-48 0C-48-28-24-38 4-36 28-35 42-22 47-9q13 2 15 9-2 7-15 9C42 22 28 35 4 36-24 38-48 28-48 0z" fill="${p1}"/><path d="M-30-12q10-14 30-14M22 20q8-4 12-12" stroke="${p3}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
const blossom = `${[0, 72, 144, 216, 288].map((turn) => `<ellipse cy="-15" rx="9" ry="14" fill="${p3}" transform="rotate(${turn})"/>`).join('')}<circle r="6" fill="${p1}"/>`;

const radish = `<path d="M0-30Q-10-66-34-78q-14 22 10 44 6 6 24 6zM0-30Q10-66 34-78q14 22-10 44-6 6-24 6z" fill="${p2}"/><path d="M0-28Q-16-64 0-94 16-64 0-28z" fill="${p2}"/><path d="M0-34c28 0 37 21 32 41-5 19-21 26-28 48l-4 24-4-24c-7-22-23-29-28-48-5-20 4-41 32-41z" fill="${p1}"/><path d="M-15 40q15 8 30 0-8 8-11 17l-4 22-4-22q-3-9-11-17z" fill="${p3}"/><path d="M-19-4q1-14 12-17" stroke="${p3}" stroke-width="5" stroke-linecap="round" fill="none"/>`;

const tulip = (cup: string, inside: string) => `<path d="M0 0Q8 70 0 150" stroke="${p2}" stroke-width="8" fill="none"/><path d="M0 150Q-44 100-34 34-2 80 2 150zM0 150Q48 116 46 60 12 90-2 150z" fill="${p2}"/><path d="M-30-50Q-14-40 0-62 14-40 30-50 40 6 0 8-40 6-30-50z" fill="${inside}"/><path d="M-30-50Q-10-30-2 8-42 4-30-50zM30-50Q10-30 2 8 42 4 30-50z" fill="${cup}"/>`;

const heron = `<path d="M-2 60V128M14 58V128M-2 128h-16M14 128H-2" stroke="${p3}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-62 62Q-40 6 14 4 44 6 42 36 36 66-4 66q-28 0-58-4z" fill="${p1}"/><path d="M-62 62Q-30 30 20 34-4 62-62 62z" fill="${p2}"/><path d="M26 24Q50 0 30-28 14-52 34-70" stroke="${p1}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M22-72q10-18 30-12l52 14-54 4q-18 6-28-6z" fill="${p1}"/><path d="M58-80l46 10-50 4z" fill="${p3}"/><path d="M42-80Q14-92-6-72q24-2 40 2z" fill="${p2}"/><circle cx="46" cy="-75" r="3.500" fill="${p2}"/>`;
const reed = (tall: number) => `<path d="M0 0V-${tall}M0 0Q-6-${tall * 0.4}-24-${tall * 0.62}M0 0Q8-${tall * 0.3} 22-${tall * 0.5}" stroke="${p2}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0-${tall}v-34" stroke="${p3}" stroke-width="12" stroke-linecap="round"/>`;

const cat = `<path d="M-58 10C-58-34-28-52 6-50 44-48 60-20 56 10 52 40 28 50-4 50-40 50-58 38-58 10z" fill="${p1}"/><path d="M10-50q-2 16 6 24M30-44q-4 14 2 22M48-28q-8 8-6 18" stroke="${p2}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-50 4l-6-26 20 10h22l18-12-2 28q4 28-26 28t-26-28z" fill="${p1}" stroke="${p0}" stroke-width="5" stroke-linejoin="round"/><path d="M-38 14q5 6 10 0M-18 14q5 6 10 0M-26 22h6" stroke="${p3}" stroke-width="3.500" stroke-linecap="round" fill="none"/><path d="M54 20Q46 58-8 46" stroke="${p2}" stroke-width="12" stroke-linecap="round" fill="none"/>`;

const fish = `<path d="M-66 0Q-24-42 34-10L62-30Q54 0 62 30L34 10Q-24 42-66 0z" fill="${p1}"/><path d="M-30-25Q-14 0-30 25" stroke="${p0}" stroke-width="4" fill="none"/><path d="M-12-18q12 18 0 36M6-16q10 16 0 32M22-11q6 11 0 22" stroke="${p2}" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="-44" cy="-5" r="5" fill="${p0}"/><path d="M-8-26q10-16 26-12l-6 14z" fill="${p3}"/>`;

const umbrella = (one: string, two: string) => `<path d="M0-66v14M0 0v58q0 16 14 16t14-14" stroke="${p3}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M-70 2A70 62 0 0 1 70 2Q58-12 46 2 34-12 23 2 12-12 0 2-12-12-23 2-34-12-46 2-58-12-70 2z" fill="${one}"/><path d="M-23 2Q-20-46 0-60 20-46 23 2 12-12 0 2-12-12-23 2z" fill="${two}"/>`;
const drops = (x: number, y: number) => [[0, 0], [26, 30], [-22, 44], [8, 74]].map(([dx, dy]) => `<path d="M${x + dx!} ${y + dy!}l-6 18" stroke="${p3}" stroke-width="5" stroke-linecap="round"/>`).join('');

const scale = (x: number, y: number, eye: string) => [[80, p1], [68, p0], [58, p2], [44, p0], [34, p1], [20, eye]].map(([size, fill]) => `<circle cx="${x}" cy="${y}" r="${size}" fill="${fill}"/>`).join('');
const waves = [0, 1, 2, 3, 4, 5, 6].map((row) => [-160, 0, 160, 320].map((x) => scale(x + (row % 2) * 80, row * 40, (row + x / 160) % 4 === 1 ? p3! : p0!)).join('')).join('');

const steps = (y: number, color: string, thick: number) => `<path d="M0 ${y}h40v-40h40v-40h40v-40h40v-40" fill="none" stroke="${color}" stroke-width="${thick}" stroke-linecap="square"/>`;

export const tiles: Record<string, Tile> = {
  lemon: { width: 260, height: 260, draw: at(70, 74, lemon, -24) + at(200, 204, lemon, 32) + at(200, 62, blossom) + at(66, 200, blossom, 20) + at(136, 134, `<circle r="6" fill="${p3}"/>`) },
  radish: { width: 190, height: 206, draw: at(48, 112, radish, -4) + at(143, 94, radish, 176) },
  tulip: { width: 200, height: 270, draw: at(50, 84, tulip(p1!, p3!), -3) + at(150, 219, tulip(p3!, p1!), 3) },
  heron: { width: 280, height: 380, draw: at(150, 300, reed(100)) + at(30, 370, reed(150)) + at(262, 220, reed(120)) + at(120, 190, reed(80)) + at(84, 112, heron) + at(204, 302, heron, 0, -1) },
  cat: { width: 260, height: 260, draw: at(66, 66, cat) + at(196, 196, cat, 0, -1) + [[196, 66], [66, 196]].map(([x, y]) => at(x!, y!, `<circle r="24" fill="${p3}"/><path d="M-22-6q22-14 42 6M-18 12q18-22 34-24M-6 22Q6 0 22 4" stroke="${p0}" stroke-width="4" fill="none"/><path d="M20 14q20 10 34-6" stroke="${p3}" stroke-width="4" fill="none" stroke-linecap="round"/>`)).join('') },
  fish: { width: 180, height: 168, draw: at(90, 42, fish) + at(180, 126, fish, 0, -1) + at(6, 38, `<circle r="8" fill="none" stroke="${p2}" stroke-width="4"/>`) + at(90, 122, `<circle r="8" fill="none" stroke="${p2}" stroke-width="4"/>`) + at(100, 104, `<circle r="4" fill="${p2}"/>`) },
  stair: { width: 160, height: 160, draw: steps(150, p1!, 22) + steps(150, p3!, 5) + steps(70, p2!, 22) },
  wave: { width: 160, height: 160, draw: waves },
  umbrella: { width: 250, height: 290, draw: at(72, 92, umbrella(p1!, p2!), -8) + at(197, 237, umbrella(p2!, p1!), 9) + drops(190, 22) + drops(66, 178) },
};
