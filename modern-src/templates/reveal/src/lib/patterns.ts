/*
 * The six coats of the wall, drawn on a canvas. 0 is the paint of today, 5 the first one.
 * The colours come from the palette (w, p and q with the number of the coat).
 */
export type Colour = (name: string) => string;
const random = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const blob = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
};
const leaf = (c: CanvasRenderingContext2D, x: number, y: number, turn: number, long: number) => {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(long * 0.5, -long * 0.36, long, 0);
  c.quadraticCurveTo(long * 0.5, long * 0.36, 0, 0);
  c.fill();
  c.restore();
};

const coats: ((c: CanvasRenderingContext2D, w: number, h: number, colour: Colour) => void)[] = [
  (c, w, h) => {
    /* A roller leaves faint stripes. */
    c.fillStyle = 'rgb(20 40 40 / .025)';
    for (let x = 0; x < w; x += 46) c.fillRect(x, 0, 21, h);
  },
  (c, w, h, colour) => {
    const next = random(77);
    c.fillStyle = colour('p1');
    for (let index = 0; index < (w * h) / 900; index++) {
      const [x, y] = [next() * w, next() * h];
      c.globalAlpha = 0.25 + next() * 0.4;
      for (let dab = 0; dab < 4; dab++) blob(c, x + next() * 26 - 13, y + next() * 22 - 11, 2 + next() * 7);
    }
    c.globalAlpha = 1;
  },
  (c, w, h, colour) => {
    const step = 116;
    for (let row = -1; row * step < h + step; row++) {
      for (let column = -1; column * step < w + step; column++) {
        const [x, y] = [column * step + (row % 2 ? step / 2 : 0), row * step * 0.92];
        [['p2', 52], ['w2', 41], ['q2', 33], ['p2', 19], ['w2', 9]].forEach(([name, size]) => {
          c.fillStyle = colour(name as string);
          c.beginPath();
          c.ellipse(x, y + (52 - (size as number)) * 0.35, (size as number) * 0.98, size as number, 0, 0, Math.PI * 2);
          c.fill();
        });
      }
    }
  },
  (c, w, h, colour) => {
    c.fillStyle = colour('p3');
    c.strokeStyle = colour('p3');
    c.lineWidth = 1.6;
    for (let row = 0; row * 40 < h + 40; row++) {
      for (let column = 0; column * 52 < w + 52; column++) {
        const [x, y] = [column * 52 + (row % 2 ? 26 : 0), row * 40];
        c.beginPath();
        c.moveTo(x, y + 13);
        c.quadraticCurveTo(x + 3, y, x, y - 11);
        c.stroke();
        leaf(c, x + 1, y + 4, -0.5, 12);
        leaf(c, x + 1, y + 1, Math.PI + 0.5, 12);
        blob(c, x, y - 13, 3.4);
      }
    }
  },
  (c, w, h, colour) => {
    c.fillStyle = colour('p4');
    for (let x = 0; x < w; x += 28) {
      c.fillRect(x, 0, 9, h);
      c.fillRect(x + 14, 0, 2, h);
    }
    for (let y = 70; y < h; y += 330) {
      c.fillStyle = colour('w4');
      c.fillRect(0, y - 6, w, 62);
      c.strokeStyle = colour('p4');
      [[6, 0], [2.5, 12]].forEach(([wide, off]) => {
        c.lineWidth = wide!;
        c.beginPath();
        for (let x = -30, up = 0; x < w + 60; x += 30, up ^= 1) c.lineTo(x, y + off! + (up ? 6 : 34));
        c.stroke();
      });
      c.fillStyle = colour('p4');
      c.fillRect(0, y - 6, w, 4);
      c.fillRect(0, y + 54, w, 4);
    }
  },
  (c, w, h, colour) => {
    const wide = 230;
    for (let row = 0; row * 210 < h + 100; row++) {
      for (let column = -1; column * wide < w + wide; column++) {
        const [x, y] = [column * wide + (row % 2 ? wide / 2 : 0), 46 + row * 210];
        c.fillStyle = colour('p5');
        for (let index = 1; index < 24; index++) {
          const t = index / 24;
          const [px, py] = [x + wide * t, y + 4 * 62 * t * (1 - t)];
          const slope = Math.atan2(248 * (1 - 2 * t), wide);
          leaf(c, px, py, slope - 0.75, 21);
          leaf(c, px, py, slope + 0.75, 21);
        }
        c.fillStyle = colour('q5');
        [[0.5, 74], [0.45, 66], [0.55, 66], [0.25, 54], [0.75, 54]].forEach(([t, down]) => blob(c, x + wide * t!, y + down!, 7));
        /* The bow that holds two garlands, and its ribbons. */
        c.strokeStyle = colour('q5');
        c.lineWidth = 5;
        c.beginPath();
        c.ellipse(x - 13, y - 5, 13, 8, 0.45, 0, Math.PI * 2);
        c.ellipse(x + 13, y - 5, 13, 8, -0.45, 0, Math.PI * 2);
        c.moveTo(x - 3, y);
        c.quadraticCurveTo(x - 22, y + 34, x - 9, y + 66);
        c.moveTo(x + 3, y);
        c.quadraticCurveTo(x + 22, y + 34, x + 9, y + 66);
        c.stroke();
        c.fillStyle = colour('p5');
        blob(c, x + wide / 2, y + 130, 4);
        for (let turn = 0; turn < 6; turn++) leaf(c, x + wide / 2 + Math.cos(turn * 1.047) * 7, y + 130 + Math.sin(turn * 1.047) * 7, turn * 1.047, 13);
      }
    }
  },
];

export const paint = (c: CanvasRenderingContext2D, coat: number, w: number, h: number, colour: Colour) => {
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = colour(`w${coat}`);
  c.fillRect(0, 0, w, h);
  coats[coat]!(c, w, h, colour);
};
