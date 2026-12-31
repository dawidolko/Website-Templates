/* Eight cars from above, front down, in centimetres around their own middle. Colours come from the palette. */
const glass = 'fill="#22303a"';
interface Shape { long: number; wide: number; nose: number; roof: [number, number]; round: number }
const shapes: Record<string, Shape> = {
  pea: { long: 270, wide: 160, nose: 46, roof: [-104, 44], round: 46 },
  radish: { long: 385, wide: 172, nose: 78, roof: [-160, 62], round: 40 },
  leek: { long: 470, wide: 180, nose: 98, roof: [-212, 78], round: 34 },
  pumpkin: { long: 515, wide: 194, nose: 40, roof: [-240, 172], round: 26 },
  aubergine: { long: 545, wide: 200, nose: 44, roof: [-262, 176], round: 18 },
  potato: { long: 530, wide: 188, nose: 96, roof: [-30, 104], round: 24 },
  chilli: { long: 410, wide: 176, nose: 104, roof: [-84, 44], round: 44 },
};
const box = (x: number, y: number, w: number, h: number, r: number, more: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${more}/>`;
const seat = (x: number, y: number) => box(x - 24, y, 48, 46, 12, 'fill="#f1e6d6"') + box(x - 24, y - 12, 48, 18, 9, 'fill="#d9c7ad"');

export const car = (id: string) => {
  if (id === 'bean') return `<g class="shadow"><path d="M2-114h12v230H2zM-26-2h68v92h-68z"/></g><path d="M0-122V122" stroke="#22303a" stroke-width="9" stroke-linecap="round"/><path d="M0-122v62M0 78v44" stroke="#111" stroke-width="13" stroke-linecap="round"/>${box(-34, -10, 68, 92, 8, 'fill="var(--bean)"')}${box(-27, -3, 54, 78, 5, 'fill="#14643f"')}<path d="M-40-26q40 18 80 0" fill="none" stroke="#22303a" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="-74" rx="13" ry="20" fill="#22303a"/><path class="beam" d="M-6 124L-40 270H40L6 124z"/>`;
  const { long, wide, nose, roof, round } = shapes[id]!;
  const [half, side] = [long / 2, wide / 2];
  const front = half - nose;
  const body = `M${-side + round} ${-half}H${side - round}Q${side} ${-half} ${side} ${-half + round}V${half - round * 1.2}Q${side - 4} ${half} ${side - round * 1.2} ${half}H${-side + round * 1.2}Q${-side + 4} ${half} ${-side} ${half - round * 1.2}V${-half + round}Q${-side} ${-half} ${-side + round} ${-half}z`;
  const inner = side - 16;
  const wheels = [-half + long * 0.2, half - long * 0.2].map((y) => box(-side - 5, y - 32, wide + 10, 64, 8, 'fill="#14181b"')).join('');
  const lights = `<g fill="#fffbe6"><path d="M${-side + 12} ${half - 22}l34 12v8h-24z M${side - 12} ${half - 22}l-34 12v8h24z"/></g><g fill="#e0291b"><path d="M${-side + 10} ${-half + 6}h30v9h-30zM${side - 40} ${-half + 6}h30v9h-30z"/></g>`;
  const mirrors = `<path d="M${-side - 18} ${front - 14}l20-6v18l-16 4zM${side + 18} ${front - 14}l-20-6v18l16 4z" fill="var(--${id})"/>`;
  const screen = `<path d="M${-inner} ${front - 4}Q0 ${front + 22} ${inner} ${front - 4}L${inner - 10} ${roof[1] - 4}Q0 ${roof[1] + 12} ${-inner + 10} ${roof[1] - 4}z" ${glass}/>`;
  const windows = `<path d="M${-inner - 4} ${front - 16}L${-inner + 8} ${roof[1] - 12}V${roof[0] + 24}L${-inner - 4} ${roof[0] + 12}zM${inner + 4} ${front - 16}L${inner - 8} ${roof[1] - 12}V${roof[0] + 24}L${inner + 4} ${roof[0] + 12}z" ${glass}/>`;
  const top = box(-inner + 10, roof[0], 2 * inner - 20, roof[1] - roof[0], 18, 'fill="#ffffff" fill-opacity=".2"');
  const extra: Record<string, string> = {
    pea: `<path d="M${-inner + 6} -112Q0 -130 ${inner - 6} -112L${inner - 14} -92H${-inner + 14}z" ${glass}/>`,
    radish: `<path d="M${-inner + 6} -168Q0 -188 ${inner - 6} -168L${inner - 14} -146H${-inner + 14}z" ${glass}/>`,
    leek: `<path d="M${-inner + 6} -216Q0 -232 ${inner - 6} -216L${inner - 14} -198H${-inner + 14}z" ${glass}/><path d="M-52-180V60M52-180V60" stroke="#22303a" stroke-width="7" stroke-linecap="round"/>`,
    pumpkin: '<path d="M-60-200H60M-60-130H60M-60-60H60M-60 10H60M-60 80H60" stroke="#8c4208" stroke-width="5" stroke-opacity=".5"/>' + box(-34, 104, 68, 44, 8, 'fill="#22303a"'),
    aubergine: '<path d="M-70-240V150M-35-240V150M0-240V150M35-240V150M70-240V150" stroke="#3f1660" stroke-width="5" stroke-opacity=".6"/>',
    potato: box(-inner + 2, -250, 2 * inner - 4, 208, 8, 'fill="#4a3a26"') + '<path d="M-60-246V-46M-30-246V-46M0-246V-46M30-246V-46M60-246V-46" stroke="#6e5839" stroke-width="5"/>',
    chilli: '',
  };
  const open = id === 'chilli' ? box(-inner + 2, -112, 2 * inner - 4, 168, 26, 'fill="#3a1210"') + seat(-34, -8) + seat(34, -8) + seat(-34, -82) + seat(34, -82) + '<circle cx="-34" cy="42" r="14" fill="none" stroke="#111" stroke-width="6"/>' : '';
  return `<path class="shadow" d="${body}" transform="translate(9 12)"/><g class="beam"><path d="M${-side + 24} ${half - 8}L${-side - 40} ${half + 190}H${-8}z M${side - 24} ${half - 8}L${side + 40} ${half + 190}H8z"/></g>${wheels}${mirrors}<path d="${body}" fill="var(--${id})"/><path d="M${-inner + 14} ${front + 26}Q0 ${front + 44} ${inner - 14} ${front + 26}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="5"/>${id === 'chilli' ? '' : id === 'potato' ? `<path d="M${-inner} 100Q0 124 ${inner} 100L${inner - 10} 66Q0 78 ${-inner + 10} 66z" ${glass}/>${box(-inner + 8, -30, 2 * inner - 16, 90, 14, 'fill="#ffffff" fill-opacity=".22"')}` : windows + screen + top}${extra[id]}${open}${id === 'chilli' ? `<path d="M${-inner} 66Q0 92 ${inner} 66L${inner - 8} 52Q0 72 ${-inner + 8} 52z" ${glass}/>` : ''}${lights}`;
};
