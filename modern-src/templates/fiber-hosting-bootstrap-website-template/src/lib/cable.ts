/*
 * The cable: twelve threads that leave the sheath and end at twelve cities. A spark runs along each of
 * them and needs a time in proportion to the real one; choosing a city sends one on its own.
 */
const holder = document.querySelector<HTMLElement>('[data-cable]')!;
const svg = holder.querySelector('svg')!;
const rows = [...holder.querySelectorAll<HTMLElement>('[data-city]')];
const lines = [...svg.querySelectorAll<SVGPathElement>('.thread')];
const sparks = [...svg.querySelectorAll<SVGPathElement>('.spark')];
const words = document.querySelector<HTMLElement>('.hero__do')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const draw = () => {
  const box = holder.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  const wide = box.width > 900;
  const start = wide ? box.width * 0.3 : box.width * 0.13;
  /* On wide screens the cable comes in below the words, on phones from above the list. */
  const middle = wide ? Math.min(box.height - 70, words.getBoundingClientRect().bottom - box.top + 96) : 46;
  rows.forEach((row, index) => {
    const spot = row.getBoundingClientRect();
    const y = spot.top - box.top + spot.height / 2;
    const end = spot.left - box.left;
    let shape: string;
    if (wide) {
      const from = middle + (index - 5.5) * 5.5;
      shape = `M${start - 40} ${from}C${start + (end - start) * 0.62} ${from} ${start + (end - start) * 0.42} ${y} ${end} ${y}`;
    } else {
      const from = start + (index - 5.5) * 5;
      const turn = Math.min(30, (y - middle) * 0.3);
      shape = `M${from} ${middle}V${y - turn}Q${from} ${y} ${from + turn} ${y}H${end}`;
    }
    lines[index]!.setAttribute('d', shape);
    sparks[index]!.setAttribute('d', shape);
  });
  svg.querySelector('[data-sheath]')!.setAttribute('d', wide ? `M-20 ${middle - 52}H${start - 60}V${middle + 52}H-20Z` : `M-20 2V${middle - 6}H${start + 52}V2Z`);
  svg.querySelector('[data-yarn]')!.setAttribute('d', wide ? `M${start - 62} ${middle - 42}H${start - 34}V${middle + 42}H${start - 62}Z` : `M${start - 42} ${middle - 8}V${middle + 14}H${start + 42}V${middle - 8}Z`);
  const print = svg.querySelector<SVGTextElement>('[data-print]')!;
  print.setAttribute('transform', wide ? `translate(${start - 84} ${middle + 9})` : `translate(${start + 60} 26)`);
  print.setAttribute('text-anchor', wide ? 'end' : 'start');
};

const send = (index: number) => {
  const spark = sparks[index]!;
  const long = spark.getTotalLength();
  spark.style.strokeDasharray = `46 ${long}`;
  spark.getAnimations().forEach((animation) => animation.cancel());
  if (calm.matches) return;
  /* One millisecond on the way is drawn as fifteen. */
  spark.animate([{ strokeDashoffset: 46, opacity: 1 }, { strokeDashoffset: -long, opacity: 1 }], { duration: Math.max(140, Number(rows[index]!.dataset.ms) * 15), easing: 'linear' });
};
const choose = (index: number) => {
  rows.forEach((row, at) => row.querySelector('button')!.setAttribute('aria-pressed', String(at === index)));
  lines.forEach((line, at) => line.classList.toggle('thread--on', at === index));
  document.querySelector('[data-say]')!.textContent = rows[index]!.dataset.say!;
  send(index);
};
rows.forEach((row, index) => row.querySelector('button')!.addEventListener('click', () => choose(index)));

new ResizeObserver(draw).observe(holder);
void document.fonts.ready.then(draw);
draw();
choose(3);
if (!calm.matches) rows.forEach((_, index) => setTimeout(() => send(index), 500 + index * 40));
