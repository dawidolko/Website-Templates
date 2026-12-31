/* The arithmetic of the bar: which plates go on each side for a load, and how a load is written. */
const plates = [25, 20, 15, 10, 5, 2.5, 1.25];

export const bar = 20;

export const side = (load: number) => {
  let rest = (load - bar) / 2;
  return plates.flatMap((plate) => {
    const count = Math.floor(rest / plate + 1e-6);
    rest -= count * plate;
    return Array.from({ length: count }, () => plate);
  });
};

export const plateClass = (plate: number) => `plate plate--${String(plate).replace('.', '-')}`;
export const kilos = (load: number) => String(Math.round(load * 100) / 100);
export const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
