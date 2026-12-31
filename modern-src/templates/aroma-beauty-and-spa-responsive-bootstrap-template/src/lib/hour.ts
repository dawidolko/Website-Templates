/* The dial of an hour: treatments follow each other round it, and a second hour gets a second ring. */
const tones = ['var(--brand)', 'var(--accent)', 'var(--ink)', 'var(--muted)'];

export const arcs = (lengths: number[]) => {
  const parts: { ring: number; from: number; size: number; tone: string }[] = [];
  let at = 0;
  lengths.forEach((length, index) => {
    let left = length;
    while (left > 0) {
      const from = at % 60;
      const size = Math.min(left, 60 - from);
      parts.push({ ring: Math.floor(at / 60), from, size, tone: tones[index % tones.length] });
      at += size;
      left -= size;
    }
  });
  return parts;
};

export const radius = (ring: number) => 150 - ring * 34;

export const dial = (lengths: number[]) =>
  arcs(lengths)
    .map(({ ring, from, size, tone }) => `<circle r="${radius(ring)}" pathLength="60" stroke="${tone}" stroke-dasharray="${Math.max(size - 0.7, 0.3)} 60" stroke-dashoffset="${-from}"/>`)
    .join('');

export const length = (minutes: number) =>
  minutes < 60 ? `${minutes} min` : minutes % 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes / 60} h`;
