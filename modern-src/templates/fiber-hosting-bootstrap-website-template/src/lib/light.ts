/* Distances on the globe and the time that light needs for them in glass, there and back. */
const rad = Math.PI / 180;

export const far = ([lat1, lon1]: [number, number], [lat2, lon2]: [number, number]) => {
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
};
/* Light runs 299 792 km in a second, in glass divided by about 1.468. */
export const inGlass = 299792 / 1.468;
export const back = (km: number) => ((2 * km) / inGlass) * 1000;
