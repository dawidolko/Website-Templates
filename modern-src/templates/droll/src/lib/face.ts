/* The face: a ball shaded with an 8 by 8 dot pattern. It looks at the pointer and laughs when it is pressed. */
const canvas = document.querySelector<HTMLCanvasElement>('[data-face]')!;
const brush = canvas.getContext('2d')!;
const size = canvas.width;
const bayer = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
let look = { x: -0.35, y: -0.3 };
let laugh = false;
let waiting = false;

const colour = (name: string) => {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1);
  return [0, 2, 4].map((place) => parseInt(hex.slice(place, place + 2), 16));
};

const draw = () => {
  waiting = false;
  const [ink, paper] = [colour('--ink'), colour('--paper')];
  const image = brush.createImageData(size, size);
  const middle = size / 2 - 0.5;
  const radius = size / 2 - 2;
  const light = { x: look.x * 0.9, y: look.y * 0.9 - 0.25, z: 0.72 };
  const turn = { x: look.x * radius * 0.26, y: look.y * radius * 0.2 };
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    const [nx, ny] = [(x - middle) / radius, (y - middle) / radius];
    const far = nx * nx + ny * ny;
    if (far > 1) continue;
    const shade = 0.16 + 0.95 * Math.max(0, nx * light.x + ny * light.y + Math.sqrt(1 - far) * light.z);
    let dark = shade * 64 < bayer[(y % 8) * 8 + (x % 8)] || far > 0.945;
    const [fx, fy] = [x - middle - turn.x, y - middle - turn.y];
    for (const side of [-1, 1]) {
      const [ex, ey] = [(fx - side * radius * 0.33) / (radius * 0.17), (fy + radius * 0.2) / (radius * (laugh ? 0.07 : 0.25))];
      const eye = ex * ex + ey * ey;
      if (eye < 1.5) dark = false;
      if (eye < 1) dark = true;
      if (!laugh && eye < 1 && (ex - look.x * 0.4 + 0.3) ** 2 + (ey - look.y * 0.4 + 0.35) ** 2 < 0.09) dark = false;
    }
    const bow = laugh ? 0.34 : 0.1;
    const mouth = fy - radius * (0.32 + bow * (1 - (fx / (radius * 0.46)) ** 2));
    if (Math.abs(fx) < radius * 0.46) {
      if (Math.abs(mouth) < 2.6) dark = false;
      if (Math.abs(mouth) < 1.4) dark = true;
      if (laugh && mouth < 0 && fy > radius * 0.32) dark = true;
    }
    image.data.set([...(dark ? ink : paper), 255], (y * size + x) * 4);
  }
  brush.putImageData(image, 0, 0);
};
const soon = () => {
  if (!waiting) requestAnimationFrame(draw);
  waiting = true;
};

addEventListener('pointermove', (event) => {
  const box = canvas.getBoundingClientRect();
  const limit = (value: number) => Math.max(-1, Math.min(1, value));
  look = { x: limit((event.clientX - box.left - box.width / 2) / 420), y: limit((event.clientY - box.top - box.height / 2) / 420) };
  soon();
});
document.querySelector('[data-laugh]')!.addEventListener('click', (event) => {
  laugh = !laugh;
  (event.currentTarget as HTMLElement).setAttribute('aria-pressed', String(laugh));
  soon();
});
document.addEventListener('lookchange', soon);
draw();
