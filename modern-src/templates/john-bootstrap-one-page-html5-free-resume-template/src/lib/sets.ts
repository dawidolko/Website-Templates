/*
 * The four sets. A set is a list of flats from the back wall to the front edge; `depth` runs from 0 (front)
 * to 5 (back) and decides how far a flat slides when somebody takes another seat. The stage is 1000 by 560.
 */
export interface Flat { depth: number; draw: string }

const row = (from: number, to: number, step: number, draw: (x: number, index: number) => string) => {
  let text = '';
  for (let x = from, index = 0; x <= to; x += step, index += 1) text += draw(x, index);
  return text;
};
const waves = (y: number, width: number, fill: string, crest: string) => {
  const line = `M-240 ${y}${row(-240, 1240, width, () => `q${width * 0.3}-${width * 0.62} ${width * 0.62}-${width * 0.3}q-${width * 0.2} ${width * 0.02} -${width * 0.14} ${width * 0.17}q${width * 0.14} ${width * 0.17} ${width * 0.52} ${width * 0.13}`)}`;
  return `<path d="${line}V700H-240z" fill="${fill}"/><path d="${line}" fill="none" stroke="${crest}" stroke-width="7" stroke-linejoin="round"/>`;
};
const chair = (x: number, y: number, size: number, color: string, turn = 0) =>
  `<g transform="translate(${x} ${y})"><path d="M0-${y + 40}V-${80 * size}" stroke="#5c5048" stroke-width="2.500"/><g transform="rotate(${turn}) scale(${size})"><path d="M-30-84h10v64h40v-64h10v90h-60zM-20-74h40v12h-40zM-20-50h40v12h-40z" fill="${color}"/><path d="M-34 0h68v11h-68z" fill="${color}"/><path d="M-30 10h10l-4 66h-9zM30 10H20l4 66h9z" fill="${color}"/></g></g>`;
const tree = (x: number, wide: number, fill: string, bark: string, lean: number) =>
  `<path d="M${x - wide} 700q${wide * 0.5}-190 ${wide * 0.3 + lean}-420q-${wide * 1.6}-60-${wide * 2.6}-150q${wide * 1.7} 60 ${wide * 2.9} 80q-10-120 ${lean}-300h${wide * 0.9}q-14 160 0 270q${wide * 1.2}-30 ${wide * 2}-130q0 120-${wide * 1.7} 220q-${wide * 0.2} 200 ${wide * 0.6} 430z" fill="${fill}"/><path d="M${x - wide * 0.2} 640q14-110 6-230M${x + wide * 0.4} 660q0-90-4-150" stroke="${bark}" stroke-width="${Math.max(3, wide * 0.1)}" fill="none" stroke-linecap="round"/>`;
const windows = (x: number, y: number, columns: number, rows: number, fill: string, step = 30) => row(0, columns * step - 1, step, (dx) => row(0, rows * (step + 8) - 1, step + 8, (dy, index) => ((dx / step + index * 2) % 5 === 3 ? '' : `<path d="M${x + dx} ${y + dy}h${step * 0.5}v${step * 0.66}h-${step * 0.5}z" fill="${fill}"/>`)));
const house = (x: number, y: number, wide: number, fill: string, roof: string, light: string) =>
  `<path d="M${x} ${y}h${wide}v500H${x}z" fill="${fill}"/><path d="M${x - 14} ${y + 6}L${x + 22} ${y - 58}h${wide - 44}l36 64z" fill="${roof}"/>${windows(x + 20, y + 34, Math.floor((wide - 24) / 40), 6, light, 40)}`;
const peg = (x: number, y: number, draw: string) => `<g transform="translate(${x} ${y})">${draw}<path d="M-20-6h6v16h-6zM14-6h6v16h-6z" fill="#7b4a2b"/></g>`;

export const sets: Record<string, Flat[]> = {
  keeper: [
    { depth: 5, draw: '<path d="M-300-100h1600v800H-300z" fill="#f7c6a3"/><path d="M-300-100h1600v250Q900 210 500 170T-300 220z" fill="#f29f8a"/><circle cx="330" cy="240" r="92" fill="#fff1d6"/><path d="M80 110h210q-10-34-46-28-14-34-52-22-36-8-44 22-52-8-68 28zM610 170h170q-8-26-38-22-12-26-42-16-30-4-36 18-40-6-54 20z" fill="#fff" opacity=".85"/>' },
    { depth: 4, draw: '<path d="M-240 420q90-90 190-60 60-80 150 0 80-20 140 60zM560 420q60-60 130-30 70-60 150 10 90-20 400 20z" fill="#7c5a86"/>' },
    { depth: 3, draw: '<path d="M590 520l40-120 60-26 40-64h110l50 70 70 30 60 120z" fill="#43345c"/><path d="M690 384l40-74h20l-20 80zM880 420l-20-40 40 30z" fill="#614c7c"/><path d="M752 318l16-212h64l16 212z" fill="#fff"/><path d="M757 262l4-50h78l4 50zM765 156l3-50h64l3 50z" fill="#d6392f"/><path d="M752 106h96v-12h-96z" fill="#2a2140"/><path d="M768 94V48h64v46z" fill="#ffe28a"/><path d="M768 48q32-44 64 0z" fill="#d6392f"/><path d="M788 48v46M812 48v46" stroke="#2a2140" stroke-width="4"/><path class="beam" d="M768 70L-240-60V210z" fill="#fff3c4" opacity=".5"/><path d="M792 318v-40h18v40z" fill="#2a2140"/>' },
    { depth: 2, draw: waves(452, 150, '#2d7f95', '#bfe6e4') },
    { depth: 1.2, draw: `<g transform="translate(330 446) rotate(-7)"><path d="M-92 0h190l-34 52H-60z" fill="#d6392f"/><path d="M-92 0h190l-6 12H-86z" fill="#fff"/><path d="M0 0v-190h7V0z" fill="#5a3a26"/><path d="M12-182q90 60 78 160H12zM-6-160Q-66-90-70-26H-6z" fill="#fff6e6"/></g>${waves(506, 190, '#1f6580', '#a5d8da')}` },
    { depth: 0.2, draw: waves(560, 240, '#164a66', '#83c4cd') },
  ],
  chairs: [
    { depth: 3.4, draw: `<path d="M-300-100h1600v560H-300z" fill="#f4d35f"/>${row(-300, 1300, 64, (x) => `<path d="M${x}-100h22v560h-22z" fill="#eec23f"/>`)}<path d="M-300 420h1600v24H-300z" fill="#fff"/><path d="M-300 444h1600v300H-300z" fill="#b9573d"/>${row(-900, 1900, 130, (x) => `<path d="M${x} 720L${500 + (x - 500) * 0.55} 444h8L${x + 14} 720z" fill="#a34630"/>`)}<path d="M150 444V120h170v324z" fill="#fff"/><path d="M166 444V136h138v308z" fill="#40281e"/><path d="M166 444V136l96 26v322z" fill="#3f8f8a"/><circle cx="246" cy="318" r="7" fill="#f4d35f"/><path d="M650 118h210v196H650z" fill="#fff"/><path d="M664 132h84v78h-84zM762 132h84v78h-84zM664 222h84v78h-84zM762 222h84v78h-84z" fill="#a9d9ea"/><path d="M640 314h230v16H640z" fill="#fff"/><path d="M440 150h110v140H440z" fill="#40281e"/><path d="M450 160h90v120h-90z" fill="#e7efe2"/><path d="M470 280q0-46 26-46t26 46z" fill="#d6392f"/><circle cx="496" cy="214" r="17" fill="#f1c29a"/>` },
    { depth: 2.4, draw: chair(90, 210, 0.9, '#2b6f77', -8) + chair(392, 150, 0.9, '#c9402f', 7) + chair(612, 220, 0.9, '#2b6f77', 12) + chair(930, 170, 0.9, '#c9402f', -10) + chair(210, 130, 0.9, '#c9402f', 9) + chair(764, 140, 0.9, '#40281e', -6) },
    { depth: 1.2, draw: '<path d="M250 410h500v24H250z" fill="#fff"/><path d="M250 432h500l-14 60q-30-22-60 0t-60 0-60 0-60 0-60 0-60 0-60 0-60 0-52-8z" fill="#fff"/><path d="M290 470h20l-10 130h-14zM710 470h-20l10 130h14z" fill="#40281e"/><path d="M320 410q0-34 34-34t34 34zM600 410v-50h12v50zM640 410v-64h12v64z" fill="#2b6f77"/><path d="M596 360h20l-10-22zM636 346h20l-10-22z" fill="#d6392f"/><ellipse cx="490" cy="408" rx="54" ry="8" fill="#2b6f77"/><path d="M450 402q6-34 40-34t40 34z" fill="#d98b3a"/>' },
    { depth: 0.3, draw: chair(226, 330, 1.35, '#40281e', 5) + chair(520, 250, 1.35, '#d6392f', -9) + chair(800, 340, 1.35, '#40281e', 11) },
  ],
  wood: [
    { depth: 5, draw: '<path d="M-300-100h1600v800H-300z" fill="#cfe3cf"/><circle cx="640" cy="190" r="110" fill="#f6fbe9"/>' },
    { depth: 4, draw: `<path d="M-300 440h1600v300H-300z" fill="#8bb59a"/>${row(-240, 1240, 86, (x, i) => tree(x, 15 + (i % 3) * 4, '#8bb59a', '#7aa58a', (i % 2 ? 1 : -1) * 16))}` },
    { depth: 2.8, draw: `<path d="M-300 490q800-40 1600 0v300H-300z" fill="#4f8a72"/>${row(-180, 1240, 172, (x, i) => tree(x + (i % 2) * 30, 25 + (i % 2) * 7, '#4f8a72', '#3e755f', (i % 2 ? -1 : 1) * 24))}` },
    { depth: 1.5, draw: `<path d="M-300 530q800-30 1600 0v300H-300z" fill="#235a4f"/>${tree(120, 42, '#235a4f', '#3d7a6a', 26)}${tree(560, 34, '#235a4f', '#3d7a6a', -30)}${tree(890, 46, '#235a4f', '#3d7a6a', 18)}<g transform="translate(700 516)"><path d="M-46 0l-14-60 32 26 28-44 28 44 32-26-14 60z" fill="#f0b93a"/><path d="M-46 0h92v12h-92z" fill="#c78a1d"/><circle cx="0" cy="-84" r="8" fill="#d6392f"/><circle cx="-60" cy="-64" r="7" fill="#d6392f"/><circle cx="60" cy="-64" r="7" fill="#d6392f"/></g>` },
    { depth: 0.2, draw: `${tree(-10, 74, '#0f2f2d', '#24514b', 34)}${tree(1010, 78, '#0f2f2d', '#24514b', -30)}<path d="M-300 560q400-34 800-6t800-10v200H-300z" fill="#0f2f2d"/>` },
  ],
  roofs: [
    { depth: 5, draw: '<path d="M-300-100h1600v800H-300z" fill="#9ed8ec"/><path d="M620 120h230q-10-46-58-38-16-44-66-30-46-10-56 30-44-4-50 38zM60 210h180q-8-34-46-28-12-32-50-22-36-6-42 22-34-2-42 28z" fill="#fff"/>' },
    { depth: 4, draw: `<path d="M80 600V210h70v-60l36-70 36 70v60h30v390zM430 600V260h120v340zM720 600V180q50-80 100 0v420zM950 600V270h130v330z" fill="#6aa9c9"/>${windows(98, 240, 4, 7, '#cdeaf4', 34)}${windows(446, 290, 3, 6, '#cdeaf4', 34)}${windows(738, 220, 2, 7, '#cdeaf4', 34)}` },
    { depth: 2.8, draw: `${house(-120, 380, 260, '#ee9a7c', '#a93f35', '#fff0d9')}${house(180, 330, 190, '#f7c873', '#8a4a3a', '#fff6e2')}${house(420, 400, 240, '#e27f77', '#8e2f3a', '#ffe9d9')}${house(710, 340, 200, '#f7d9a0', '#a93f35', '#fff')}${house(950, 390, 230, '#ee9a7c', '#8a4a3a', '#fff0d9')}<path d="M240 276v-50h30v50zM800 286v-60h34v60z" fill="#6b3a30"/>` },
    { depth: 1.4, draw: `<path d="M-300 190Q200 300 500 290T1300 170" stroke="#3a2a2a" stroke-width="4" fill="none"/>${peg(150, 270, '<path d="M-44 0h88l26 34-22 18-12-14v78h-72V38l-12 14-22-18z" fill="#fff"/>')}${peg(296, 288, '<path d="M-34 0h68l14 130h-38l-10-84-10 84h-38z" fill="#2f63a8"/>')}${peg(450, 294, '<path d="M-60 0H60v150H-60z" fill="#fff"/><path d="M-60 26H60v14H-60zM-60 110H60v14H-60z" fill="#d6392f"/>')}${peg(606, 292, '<path d="M-24 0h48v70q0 20 26 24v26h-44q-30-6-30-46z" fill="#d6392f"/>')}${peg(730, 282, '<path d="M-28 0h56l34 126h-124z" fill="#f2b632"/><circle cx="-8" cy="50" r="7" fill="#fff"/><circle cx="16" cy="86" r="7" fill="#fff"/><circle cx="-24" cy="96" r="7" fill="#fff"/>')}${peg(872, 262, '<path d="M-44 0h88l26 34-22 18-12-14v78h-72V38l-12 14-22-18z" fill="#2b8a6f"/>')}` },
    { depth: 0.2, draw: `<path d="M-300 640L120 440h260l200 200z" fill="#7a2b33"/>${row(-260, 520, 52, (x) => `<path d="M${x} 620q26 26 52 0" stroke="#5a1c25" stroke-width="7" fill="none"/>`)}${row(20, 420, 48, (x) => `<path d="M${x} 540q24 24 48 0" stroke="#5a1c25" stroke-width="7" fill="none"/>`)}<path d="M170 450V330h84v120z" fill="#4a2028"/><path d="M160 318h104v18H160z" fill="#2f1219"/><path d="M640 700l120-130h560v200z" fill="#4a2028"/><g fill="#1d1720"><path d="M850 572q-10-62 30-76l-2-30 16 14h18l16-14v36q28 24 18 70z"/><path d="M944 566q42-10 34-60 14 0 16 14 0 58-52 62z"/></g><path d="M888 494h7v7h-7zM910 494h7v7h-7z" fill="#f2b632"/>` },
  ],
};
