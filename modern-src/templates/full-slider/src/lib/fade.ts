/*
 * How a slide loses its colours. Of the three dyes the cyan one goes first in the dark of an attic,
 * so the picture turns pink and flat. A drawing of the usual pattern, not a measurement.
 */
export const dyes = (years: number) => ({ cyan: Math.exp(-years / 46), magenta: Math.exp(-years / 260), yellow: Math.exp(-years / 110) });

/* The matrix for feColorMatrix: less dye means more of the light it used to hold back. */
export const matrix = (years: number) => {
  const { cyan, magenta, yellow } = dyes(years);
  const row = (dye: number, at: number) => {
    const slope = 0.42 + 0.58 * dye;
    const lift = (1 - slope) * 0.86;
    const values = [0, 0, 0, 0, lift];
    values[at] = slope;
    return values.map((value) => value.toFixed(3)).join(' ');
  };
  return `${row(cyan, 0)} ${row(magenta, 1)} ${row(yellow, 2)} 0 0 0 1 0`;
};
