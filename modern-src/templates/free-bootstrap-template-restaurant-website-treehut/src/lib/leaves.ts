/*
 * Draws the foliage: a crown is an oval with a bumpy edge. The same seed always gives the same tree,
 * so the pages do not change from build to build.
 */
export const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

export const crown = (x: number, y: number, width: number, height: number, bumps: number, seed: number) => {
  const next = random(seed);
  const points = Array.from({ length: bumps }, (_, index) => {
    const angle = ((index + next() * 0.5) / bumps) * Math.PI * 2;
    const reach = 0.9 + next() * 0.16;
    return [x + Math.cos(angle) * width * reach, y + Math.sin(angle) * height * reach];
  });
  return `${points
    .map(([px, py], index) => {
      const [qx, qy] = points[(index + 1) % bumps];
      const radius = Math.hypot(qx - px, qy - py) * (0.52 + next() * 0.1);
      return `${index ? '' : `M${px.toFixed(0)} ${py.toFixed(0)}`}A${radius.toFixed(0)} ${radius.toFixed(0)} 0 0 1 ${qx.toFixed(0)} ${qy.toFixed(0)}`;
    })
    .join('')}Z`;
};

/** Small leaves scattered over a crown, as one path. */
export const leaves = (x: number, y: number, width: number, height: number, count: number, seed: number) => {
  const next = random(seed);
  return Array.from({ length: count }, () => {
    const angle = next() * Math.PI * 2;
    const reach = Math.sqrt(next()) * 0.85;
    const [px, py] = [x + Math.cos(angle) * width * reach, y + Math.sin(angle) * height * reach];
    const turn = next() * Math.PI;
    const size = 8 + next() * 8;
    const [ax, ay] = [Math.cos(turn) * size, Math.sin(turn) * size];
    return `M${(px - ax).toFixed(0)} ${(py - ay).toFixed(0)}q${(ax + ay * 0.7).toFixed(0)} ${(ay - ax * 0.7).toFixed(0)} ${(ax * 2).toFixed(0)} ${(ay * 2).toFixed(0)}q${(-ax - ay * 0.7).toFixed(0)} ${(-ay + ax * 0.7).toFixed(0)} ${(-ax * 2).toFixed(0)} ${(-ay * 2).toFixed(0)}`;
  }).join('');
};
