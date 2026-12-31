/* The Beaufort scale: speeds in knots and km/h, the probable height of waves on the open sea in metres, and what you see. */
export interface Step { name: string; knots: [number, number]; kmh: [number, number]; waves: number; sea: string; land: string }

export const scale: Step[] = [
  { name: 'Calm', knots: [0, 0], kmh: [0, 1], waves: 0, sea: 'The sea is like a mirror. You can hear people talk on the other side of the bay.', land: 'Smoke goes straight up.' },
  { name: 'Light air', knots: [1, 3], kmh: [2, 5], waves: 0.1, sea: 'Ripples like fish scales, without any foam.', land: 'Smoke drifts, but a weather vane does not turn.' },
  { name: 'Light breeze', knots: [4, 6], kmh: [6, 11], waves: 0.2, sea: 'Small, short waves. Their crests look like glass and do not break.', land: 'You feel it on your face. Leaves rustle.' },
  { name: 'Gentle breeze', knots: [7, 10], kmh: [12, 19], waves: 0.6, sea: 'Large ripples. The first crests break, and here and there is a white horse.', land: 'Leaves and thin twigs move all the time. A light flag stands out.' },
  { name: 'Moderate breeze', knots: [11, 16], kmh: [20, 28], waves: 1, sea: 'Small waves that get longer, with white horses quite often.', land: 'Dust and paper fly. Small branches move.' },
  { name: 'Fresh breeze', knots: [17, 21], kmh: [29, 38], waves: 2, sea: 'Long waves of middle height. White horses everywhere, and some spray.', land: 'Small trees in leaf begin to sway.' },
  { name: 'Strong breeze', knots: [22, 27], kmh: [39, 49], waves: 3, sea: 'Large waves begin to form. White crests far and wide, and spray in your face.', land: 'Big branches move, wires whistle, umbrellas become a problem.' },
  { name: 'Near gale', knots: [28, 33], kmh: [50, 61], waves: 4, sea: 'The sea heaps up. The foam of breaking waves is blown into streaks.', land: 'Whole trees move. It is hard work to walk against it.' },
  { name: 'Gale', knots: [34, 40], kmh: [62, 74], waves: 5.5, sea: 'High, long waves. The edges of the crests break into spindrift.', land: 'Twigs break off. Walking is hardly possible.' },
  { name: 'Strong gale', knots: [41, 47], kmh: [75, 88], waves: 7, sea: 'High waves with dense streaks of foam. The crests begin to topple and roll.', land: 'Slates and chimney pots come down.' },
  { name: 'Storm', knots: [48, 55], kmh: [89, 102], waves: 9, sea: 'Very high waves with long, hanging crests. The whole sea looks white.', land: 'Trees are uprooted. This is rare away from the coast.' },
  { name: 'Violent storm', knots: [56, 63], kmh: [103, 117], waves: 11.5, sea: 'Waves so high that a ship can be lost behind them. Foam lies on everything.', land: 'Damage far and wide.' },
  { name: 'Hurricane force', knots: [64, 64], kmh: [118, 118], waves: 14, sea: 'The air is full of foam and spray. You cannot see far, and you should not be here.', land: 'Devastation.' },
];

export const units: [string, number][] = [['km/h', 1], ['knots', 1.852], ['m/s', 3.6], ['mph', 1.609]];

export const forceOf = (kmh: number) => {
  const force = scale.findIndex((step, index) => index < 12 && kmh < scale[index + 1].kmh[0] - (index ? 0.5 : 0));
  return force < 0 ? 12 : force;
};

export const speed = (step: Step, unit: 'kmh' | 'knots') => {
  const [from, to] = step[unit];
  if (from === to) return from ? `${from} or more` : 'less than 1';
  return from ? `${from} to ${to}` : `up to ${to}`;
};

/** A wind barb as on a weather chart: a half stroke for 5 knots, a stroke for 10, a flag for 50. */
export const barb = (force: number) => {
  let left = Math.round((force > 11 ? 65 : (scale[force].knots[0] + scale[force].knots[1]) / 2) / 5) * 5;
  let x = 8;
  let path = `M8 40H92`;
  if (left && left < 10) x += 9;
  for (; left >= 50; left -= 50, x += 15) path += `M${x} 40l-4-26 14 26z`;
  for (; left >= 10; left -= 10, x += 9) path += `M${x} 40l-9-26`;
  if (left >= 5) path += `M${x} 40l-4.500-13`;
  return force ? path : 'M36 40a14 14 0 1 0 28 0a14 14 0 1 0-28 0';
};
