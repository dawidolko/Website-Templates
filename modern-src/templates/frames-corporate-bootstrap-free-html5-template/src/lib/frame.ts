/*
 * Draws a framed picture as SVG, one unit is a centimetre. The four sides are cut at 45 degrees and get
 * their own light, as a lamp from the upper left would give it.
 */
export interface Moulding { id: string; wide: number; bands: [number, string][] }
export interface Look { w: number; h: number; mount: number; colour: string; moulding: Moulding; glass?: string; inside: string; key: string }

const strip = (x: number, y: number, w: number, h: number, by: number) => {
  const [a, b, c, d] = [`${x} ${y}`, `${x + w} ${y}`, `${x + w} ${y + h}`, `${x} ${y + h}`];
  const [e, f, g, i] = [`${x + by} ${y + by}`, `${x + w - by} ${y + by}`, `${x + w - by} ${y + h - by}`, `${x + by} ${y + h - by}`];
  return [[a, b, f, e, 0.12], [d, a, e, i, 0.04], [b, c, g, f, -0.1], [c, d, i, g, -0.2]] as const;
};

export const outer = ({ w, h, mount, moulding }: Look) => [w + 2 * (mount + moulding.wide), h + 2 * (mount + moulding.wide)] as const;

export const frame = (look: Look) => {
  const { w, h, mount, colour, moulding, glass, inside, key } = look;
  const [long, high] = outer(look);
  const m = moulding.wide;
  let at = 0;
  const bands = moulding.bands.map(([share, tone]) => {
    const by = share * m;
    const sides = strip(at, at, long - 2 * at, high - 2 * at, by).map(([p, q, r, s, light]) => `<path d="M${p}L${q}L${r}L${s}Z" fill="${tone}"/><path d="M${p}L${q}L${r}L${s}Z" fill="${light > 0 ? '#fff' : '#000'}" fill-opacity="${Math.abs(light)}"/>`).join('');
    at += by;
    return sides;
  }).join('');
  const joints = `<path d="M0 0L${m} ${m}M${long} 0L${long - m} ${m}M${long} ${high}L${long - m} ${high - m}M0 ${high}L${m} ${high - m}" stroke="#000" stroke-opacity=".35" stroke-width="${Math.min(0.14, m / 14)}"/>`;
  const [ix, iy, iw, ih] = [m, m, long - 2 * m, high - 2 * m];
  return `<g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="${colour}"/>
    <svg x="${m + mount}" y="${m + mount}" width="${w}" height="${h}" ${inside}</svg>
    ${mount > 0 ? `<path d="M${m + mount} ${m + mount + h}v${-h}h${w}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".3"/><path d="M${m + mount + w} ${m + mount}v${h}h${-w}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width=".3"/>` : ''}
    ${glass === 'plain' ? `<clipPath id="pane-${key}"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#pane-${key})" fill="#fff"><path fill-opacity=".2" d="M${ix + iw * 0.12} ${iy + ih}L${ix + iw * 0.62} ${iy}h${iw * 0.2}L${ix + iw * 0.32} ${iy + ih}Z"/><path fill-opacity=".14" d="M${ix + iw * 0.38} ${iy + ih}L${ix + iw * 0.88} ${iy}h${iw * 0.06}L${ix + iw * 0.44} ${iy + ih}Z"/></g>` : ''}
    <path d="M${ix} ${iy + ih}V${iy}H${ix + iw}" fill="none" stroke="#000" stroke-opacity=".32" stroke-width="${Math.max(0.35, m / 9)}"/>${bands}${joints}</g>`;
};
export const drawn = (picture: { w: number; h: number; draw: string }) => `viewBox="0 0 ${picture.w} ${picture.h}" preserveAspectRatio="xMidYMid slice">${picture.draw}`;
