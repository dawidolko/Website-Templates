/*
 * The picture in the viewfinder: a pinwheel in a flower box, a road and a town in the dusk.
 * It is drawn the way a camera would see it. The aperture sets the size of the light discs, the
 * shutter adds up positions of everything that moves, the ISO adds grain, and all three set the light.
 */
export interface Settings { f: number; s: number; iso: number; tripod: boolean }

export const W = 1200;
export const H = 800;
const turns = 1.7;
const hub = { x: 470, y: 330, r: 205 };

/* Stops away from the right exposure. At dusk that is f/4, 1/60 s, ISO 800. */
export const stops = ({ f, s, iso }: Settings) => Math.log2((16 / (f * f)) * (s * 60) * (iso / 800));
/* Width of the disc a far light makes, in pixels. */
export const melt = (f: number) => Math.max(0, 74 / f - 4.6);

const random = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const board = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });

interface Light { x: number; y: number; r: number; color: string }
const next = random(41);
const houses = Array.from({ length: 26 }, (_, i) => ({ x: i * 50 - 40 + next() * 20, w: 44 + next() * 50, h: 90 + next() * 210, tone: next() }));
const colors = ['#ffe9a8', '#ffd27a', '#fff6dc', '#ffd27a', '#9fe0ff', '#ff9d8a', '#b7f0c0'];
const lights: Light[] = houses.flatMap((house) =>
  Array.from({ length: Math.round(house.h / 62) }, () => ({ x: house.x + 8 + next() * (house.w - 16), y: 560 - next() * (house.h - 24), r: 3, color: colors[Math.floor(next() * colors.length)]! })),
);
const cars = Array.from({ length: 7 }, (_, i) => ({ x: next() * W, y: i % 2 ? 588 : 604, v: i % 2 ? 420 : -360, color: i % 2 ? '#fff3cf' : '#ff4a3d' }));

const drawTown = (c: CanvasRenderingContext2D) => {
  const sky = c.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, '#20356f');
  sky.addColorStop(0.62, '#6b7fb8');
  sky.addColorStop(1, '#f0b9b4');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  for (const house of houses) {
    c.fillStyle = house.tone > 0.5 ? '#2a2f58' : '#343a68';
    c.fillRect(house.x, 565 - house.h, house.w, house.h + 10);
    if (house.tone > 0.72) c.fillRect(house.x + house.w * 0.4, 565 - house.h - 34, 7, 36);
  }
  c.fillStyle = '#23274a';
  c.fillRect(0, 562, W, H);
  c.fillStyle = '#4b4f7c';
  c.fillRect(0, 578, W, 40);
};

const disc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, round: boolean) => {
  c.beginPath();
  if (round) c.arc(x, y, r, 0, 7);
  else for (let k = 0; k < 7; k += 1) c.lineTo(x + r * Math.cos(k * 0.8976 + 0.3), y + r * Math.sin(k * 0.8976 + 0.3));
  c.closePath();
  c.fill();
};

/* Everything behind the pinwheel. Blur by drawing small and scaling up works in every browser. */
const drawFar = (settings: Settings, at: number) => {
  const size = melt(settings.f);
  const far = board(W, H);
  const c = far.getContext('2d')!;
  drawTown(c);
  if (size > 1.5) {
    const part = 1 / (1 + size / 5);
    const small = board(Math.ceil(W * part), Math.ceil(H * part));
    const s = small.getContext('2d')!;
    s.imageSmoothingQuality = 'high';
    s.drawImage(far, 0, 0, small.width, small.height);
    c.imageSmoothingQuality = 'high';
    c.drawImage(small, 0, 0, W, H);
  }
  const round = settings.f < 2;
  c.globalCompositeOperation = 'lighter';
  const strength = (r: number) => Math.min(1, Math.max(0.24, 9 / r));
  for (const light of lights) {
    const r = Math.max(light.r, size);
    c.globalAlpha = strength(r);
    c.fillStyle = light.color;
    disc(c, light.x, light.y, r, round || r < 5);
  }
  for (const car of cars) {
    const way = car.v * settings.s;
    const steps = Math.max(1, Math.min(70, Math.ceil(Math.abs(way) / Math.max(3, size * 0.5))));
    const r = Math.max(4.5, size);
    c.fillStyle = car.color;
    c.globalAlpha = Math.max(0.05, strength(r) * (steps > 1 ? Math.min(1, 5 / Math.sqrt(steps)) : 1));
    for (let k = 0; k < steps; k += 1) {
      const x = (((car.x + car.v * at + (way * k) / steps) % (W + 200)) + W + 200) % (W + 200) - 100;
      disc(c, x, car.y, r, round || r < 5);
    }
  }
  return far;
};

const paper = ['#f7f3ea', '#ff4f6d', '#f7f3ea', '#18a7c9', '#f7f3ea', '#ffc531', '#f7f3ea', '#3fae5c'];
const drawBlades = (c: CanvasRenderingContext2D, angle: number) => {
  for (let k = 0; k < 8; k += 1) {
    c.save();
    c.translate(hub.x, hub.y);
    c.rotate(angle + (k * Math.PI) / 4);
    c.fillStyle = paper[k]!;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(hub.r * 0.98, -8);
    c.quadraticCurveTo(hub.r * 0.72, -hub.r * 0.46, hub.r * 0.3, -hub.r * 0.42);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgb(10 14 40 / .2)';
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(hub.r * 0.98, -8);
    c.quadraticCurveTo(hub.r * 0.5, -hub.r * 0.1, 0, 0);
    c.fill();
    c.restore();
  }
};

const drawBox = (c: CanvasRenderingContext2D) => {
  c.strokeStyle = '#e8e3d6';
  c.lineWidth = 11;
  c.beginPath();
  c.moveTo(hub.x, hub.y);
  c.lineTo(hub.x + 6, 700);
  c.stroke();
  const leaf = random(9);
  for (let k = 0; k < 90; k += 1) {
    const x = 60 + leaf() * 1080;
    const y = 700 - leaf() * 92 * (1 - Math.abs(x - 600) / 1500);
    c.fillStyle = ['#1f6b46', '#2d8a55', '#174f38', '#45a068'][k % 4]!;
    c.beginPath();
    c.ellipse(x, y, 34, 13, leaf() * 3.1, 0, 7);
    c.fill();
  }
  for (let k = 0; k < 15; k += 1) {
    const x = 90 + leaf() * 1020;
    const y = 676 - leaf() * 78;
    c.fillStyle = ['#ff6f91', '#fff', '#ff4f6d'][k % 3]!;
    for (let p = 0; p < 5; p += 1) {
      c.beginPath();
      c.arc(x + 13 * Math.cos(p * 1.257), y + 13 * Math.sin(p * 1.257), 10.5, 0, 7);
      c.fill();
    }
    c.fillStyle = '#ffd54a';
    c.beginPath();
    c.arc(x, y, 7, 0, 7);
    c.fill();
  }
  c.fillStyle = '#a63d3a';
  c.fillRect(30, 694, 1140, 120);
  c.fillStyle = '#8a2f2e';
  c.fillRect(30, 694, 1140, 16);
};

let speckle: HTMLCanvasElement | undefined;
const grain = () => {
  if (speckle) return speckle;
  speckle = board(300, 300);
  const c = speckle.getContext('2d')!;
  const image = c.createImageData(300, 300);
  const dice = random(77);
  for (let k = 0; k < image.data.length; k += 4) {
    const base = dice() * 255;
    image.data[k] = base * 0.7 + dice() * 76;
    image.data[k + 1] = base * 0.7 + dice() * 76;
    image.data[k + 2] = base * 0.7 + dice() * 76;
    image.data[k + 3] = 255;
  }
  c.putImageData(image, 0, 0);
  return speckle;
};

export const takePicture = (target: HTMLCanvasElement, settings: Settings, at: number) => {
  const c = target.getContext('2d')!;
  const far = drawFar(settings, at);
  /* The moving blades: the mean of many positions, only inside their own square. */
  const side = hub.r * 2 + 20;
  const [left, top] = [hub.x - side / 2, hub.y - side / 2];
  const swing = Math.PI * 2 * turns * settings.s;
  const steps = Math.max(1, Math.min(40, Math.ceil((swing * hub.r) / 9)));
  const sum = board(side, side);
  const s = sum.getContext('2d')!;
  const one = board(side, side);
  const o = one.getContext('2d')!;
  for (let k = 0; k < steps; k += 1) {
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.drawImage(far, left, top, side, side, 0, 0, side, side);
    o.translate(-left, -top);
    o.strokeStyle = '#e8e3d6';
    o.lineWidth = 11;
    o.beginPath();
    o.moveTo(hub.x, hub.y);
    o.lineTo(hub.x + 6, 700);
    o.stroke();
    drawBlades(o, at * turns * Math.PI * 2 + (swing * k) / steps);
    s.globalAlpha = 1 / (k + 1);
    s.drawImage(one, 0, 0);
  }
  const whole = board(W, H);
  const w = whole.getContext('2d')!;
  w.drawImage(far, 0, 0);
  drawBox(w);
  w.drawImage(sum, left, top);
  w.fillStyle = '#15180a';
  w.beginPath();
  w.arc(hub.x, hub.y, 15, 0, 7);
  w.fill();

  c.globalCompositeOperation = 'source-over';
  /* Hands shake. A tripod does not. */
  const shake = settings.tripod ? 0 : Math.max(0, settings.s - 1 / 50) * 130;
  const moves = shake > 0.8 ? Math.min(14, 3 + Math.round(shake / 3)) : 1;
  for (let k = 0; k < moves; k += 1) {
    c.globalAlpha = 1 / (k + 1);
    const way = moves > 1 ? (k / (moves - 1) - 0.5) * Math.min(46, shake) : 0;
    c.drawImage(whole, way, Math.sin(way / 7) * Math.min(12, shake / 3));
  }
  c.globalAlpha = 1;
  const off = stops(settings);
  if (off < 0) {
    c.globalCompositeOperation = 'multiply';
    const g = Math.round(255 * 2 ** (off / 1.6));
    c.fillStyle = `rgb(${g} ${g} ${g})`;
    c.fillRect(0, 0, W, H);
  } else if (off > 0) {
    c.globalCompositeOperation = 'color-dodge';
    const g = Math.round(255 * (1 - 2 ** (-off / 1.9)));
    c.fillStyle = `rgb(${g} ${g} ${g})`;
    c.fillRect(0, 0, W, H);
  }
  const noise = Math.min(0.62, Math.sqrt(settings.iso / 12800) * 0.6 - 0.06);
  if (noise > 0) {
    c.globalCompositeOperation = 'overlay';
    c.globalAlpha = noise;
    c.fillStyle = c.createPattern(grain(), 'repeat')!;
    c.fillRect(0, 0, W, H);
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
};
