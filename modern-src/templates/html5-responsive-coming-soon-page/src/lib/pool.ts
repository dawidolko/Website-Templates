/*
 * Draws the pool from above: a floor of small square tiles with the four numbers laid in darker
 * ones, light that moves over them, ropes between the lanes and one swimmer who needs a minute
 * for a length. Numbers are drawn from a grid of five by seven tiles.
 */
const digits: Record<string, string> = {
  0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100010001000100011111', 3: '11111000100010000010000011000101110', 4: '00010001100101010010111110001000010',
  5: '11111100001111000001000011000101110', 6: '00110010001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010001001100',
};

export interface Scene {
  lanes: string[];
  /* How far the swimmer is, from 0 to 1. */
  length: number;
}

const channel = (hex: string, at: number) => parseInt(hex.slice(at, at + 2), 16);
const mix = (from: string, to: string, share: number) =>
  `rgb(${[1, 3, 5].map((at) => Math.round(channel(from, at) + (channel(to, at) - channel(from, at)) * share)).join(' ')})`;

export const createPool = (canvas: HTMLCanvasElement, read: () => Scene) => {
  const context = canvas.getContext('2d')!;
  const rings: { x: number; y: number; born: number }[] = [];
  let shades: string[] = [];
  let laid: string[] = [];
  let colours: Record<string, string> = {};
  let width = 0;
  let height = 0;

  const colour = () => {
    const style = getComputedStyle(document.documentElement);
    colours = Object.fromEntries(['water', 'tile', 'rope', 'rope-2'].map((name) => [name, style.getPropertyValue(`--${name}`).trim()]));
    shades = Array.from({ length: 12 }, (_, step) => mix(colours.water, step < 5 ? '#04283f' : '#ffffff', step < 5 ? (5 - step) * 0.035 : (step - 5) ** 1.5 * 0.034));
    laid = Array.from({ length: 12 }, (_, step) => mix(colours.tile, colours.water, 0.02 + step * 0.012));
  };

  const size = () => {
    const box = canvas.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
  };

  const swimmer = (x: number, y: number, unit: number, time: number) => {
    const stroke = Math.sin(time * 3.2);
    context.save();
    context.translate(x, y);
    context.scale(unit, unit);
    context.lineCap = 'round';
    context.strokeStyle = 'rgb(255 255 255 / .55)';
    context.lineWidth = 0.35;
    for (const side of [-1, 1]) {
      context.beginPath();
      context.moveTo(-5.4, side * 0.6);
      context.lineTo(-8.5 - Math.abs(stroke), side * 1.7);
      context.stroke();
    }
    context.strokeStyle = '#c98662';
    context.lineWidth = 0.75;
    for (const side of [-1, 1]) {
      const reach = side * stroke;
      context.beginPath();
      context.moveTo(-3, side * 0.45);
      context.lineTo(-5.6, side * (0.5 + reach * 0.18));
      context.moveTo(0.2, side * 0.9);
      context.lineTo(1.2 + reach * 1.2, side * 1.7);
      context.lineTo(1.4 + reach * 2.6, side * (1.25 - Math.max(0, reach) * 0.5));
      context.stroke();
    }
    context.lineWidth = 1.9;
    context.strokeStyle = colours.rope;
    context.beginPath();
    context.moveTo(-0.2, 0);
    context.lineTo(-2.6, 0);
    context.stroke();
    context.fillStyle = colours['rope-2'];
    context.beginPath();
    context.arc(1.6, 0, 0.95, 0, 7);
    context.fill();
    context.restore();
  };

  const draw = (time: number, still = false) => {
    const { lanes, length } = read();
    const lane = height / lanes.length;
    const cell = lane / 11;
    const columns = Math.ceil(width / cell) + 1;
    context.fillStyle = mix(colours.water, '#ffffff', 0.32);
    context.fillRect(0, 0, width, height);
    while (rings.length && time - rings[0].born > 4) rings.shift();

    for (let row = 0; row < lanes.length * 11; row += 1) {
      const inLane = row % 11;
      const text = lanes[Math.floor(row / 11)];
      for (let column = 0; column < columns; column += 1) {
        const place = column - 2;
        const letter = place >= 0 ? text[Math.floor(place / 6)] : undefined;
        const on = letter !== undefined && inLane >= 2 && inLane < 9 && place % 6 < 5 && digits[letter]?.[(inLane - 2) * 5 + (place % 6)] === '1';
        let x = column * cell;
        let y = row * cell;
        const grain = ((column * 73 + row * 151) % 17) / 17;
        let light = Math.sin(column * 0.31 + row * 0.12 + time * 0.9) + Math.sin(column * 0.17 - row * 0.29 - time * 0.7) + Math.sin((column + row) * 0.11 + time * 0.5);
        if (!still) {
          x += Math.sin(row * 0.35 + time * 1.1) * cell * 0.1;
          y += Math.sin(column * 0.28 + time * 0.9) * cell * 0.1;
          for (const ring of rings) {
            const dx = x - ring.x;
            const dy = y - ring.y;
            const far = Math.hypot(dx, dy) || 1;
            const age = time - ring.born;
            const wave = far - age * 190;
            if (Math.abs(wave) < 60) {
              const push = Math.cos((wave / 60) * 1.57) * Math.sin(wave * 0.12) * Math.max(0, 1 - age / 4) * cell * 0.5;
              x += (dx / far) * push;
              y += (dy / far) * push;
              light += push * 0.5;
            }
          }
        }
        const step = Math.min(11, Math.max(0, Math.round(4.2 + light * 1.7 + grain * 2.4)));
        context.fillStyle = on ? laid[step] : shades[step];
        context.fillRect(x + 0.6, y + 0.6, cell - 1.2, cell - 1.2);
      }
    }

    const float = Math.max(9, cell * 1.35);
    for (let line = 1; line < lanes.length; line += 1) {
      for (let at = 0; at * float < width; at += 1) {
        const bob = still ? 0 : Math.sin(at * 0.22 + time * 1.3 + line) * cell * 0.16;
        context.fillStyle = Math.floor(at / 5) % 2 ? colours['rope-2'] : colours.rope;
        context.beginPath();
        context.roundRect(at * float + 1, line * lane - cell * 0.42 + bob, float - 2, cell * 0.84, cell * 0.3);
        context.fill();
      }
    }

    const from = cell * 20;
    swimmer(from + (width - from - cell * 6) * length, height - lane / 2, cell * 1.05, still ? 0.4 : time);
  };

  colour();
  size();
  return { draw, size, colour, ring: (x: number, y: number, time: number) => rings.length < 6 && rings.push({ x, y, born: time }) };
};
