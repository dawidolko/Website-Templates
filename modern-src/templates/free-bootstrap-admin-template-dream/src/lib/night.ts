/*
 * One night of a small sleeper company: the line, the trains, and the sums behind the graph.
 * Times are minutes after 18:00. A train that is late wins two minutes back on every section.
 */
export const stations = [
  { name: 'Brackwater', km: 0 },
  { name: 'Lindholt', km: 96 },
  { name: 'Ostermoor', km: 214 },
  { name: 'Kale Junction', km: 352 },
  { name: 'Upper Saal', km: 487 },
  { name: 'Varn', km: 610 },
  { name: 'Tarn Pass', km: 742 },
  { name: 'Bellacqua', km: 905 },
];
/* Sections with one track, by the number of the station where they begin. */
export const single = [4, 5];

export interface Train {
  id: string;
  name: string;
  from: number;
  to: number;
  leaves: number;
  speed: number;
  stand: number;
  late?: { at: number; minutes: number; why: string };
}
export const trains: Train[] = [
  { id: '401', name: 'Pole Star', from: 0, to: 7, leaves: 125, speed: 96, stand: 5 },
  { id: '402', name: 'Long Way Home', from: 7, to: 0, leaves: 170, speed: 94, stand: 5, late: { at: 6, minutes: 24, why: 'A door on coach 23 would not close at Tarn Pass.' } },
  { id: '405', name: 'Salt Coast', from: 1, to: 7, leaves: 262, speed: 98, stand: 4 },
  { id: '408', name: 'Early Bread', from: 6, to: 1, leaves: 245, speed: 92, stand: 4 },
  { id: '411', name: 'Short Night', from: 0, to: 4, leaves: 372, speed: 90, stand: 8 },
  { id: '414', name: 'Cars and Dogs', from: 4, to: 0, leaves: 86, speed: 84, stand: 9 },
];
export const dawn = 860;

export interface Stop { station: number; arrive: number; leave: number; planArrive: number; planLeave: number; held: number }
export type Holds = Record<string, Record<number, number>>;

export const clock = (minutes: number) => {
  const all = (((Math.round(minutes) + 18 * 60) % 1440) + 1440) % 1440;
  return `${String(Math.floor(all / 60)).padStart(2, '0')}:${String(all % 60).padStart(2, '0')}`;
};

export const run = (train: Train, holds: Holds): Stop[] => {
  const step = train.to > train.from ? 1 : -1;
  const stops: Stop[] = [];
  let plan = train.leaves;
  let late = 0;
  for (let station = train.from; ; station += step) {
    const first = station === train.from;
    const last = station === train.to;
    if (!first) {
      plan += Math.round((Math.abs(stations[station]!.km - stations[station - step]!.km) / train.speed) * 60);
      late = Math.max(0, late - 2);
    }
    const planLeave = first || last ? plan : plan + train.stand;
    const arrive = plan + late;
    const held = holds[train.id]?.[station] ?? 0;
    late += (train.late?.at === station ? train.late.minutes : 0) + held;
    stops.push({ station, arrive, leave: last ? arrive : planLeave + late, planArrive: plan, planLeave, held });
    if (last) return stops;
    plan = planLeave;
  }
};

export interface Conflict { section: number; a: string; b: string; from: number; to: number }
/* Two trains against each other on one track at the same time. */
export const conflicts = (holds: Holds): Conflict[] => {
  const runs = trains.map((train) => ({ train, stops: run(train, holds) }));
  const list: Conflict[] = [];
  for (const section of single) {
    const inside = runs.flatMap(({ train, stops }) => {
      const at = stops.findIndex((stop, index) => index < stops.length - 1 && Math.min(stop.station, stops[index + 1]!.station) === section);
      return at < 0 ? [] : [{ train, from: stops[at]!.leave, to: stops[at + 1]!.arrive, up: train.to > train.from }];
    });
    inside.forEach((one, index) => {
      for (const two of inside.slice(index + 1)) {
        if (one.up !== two.up && one.from < two.to && two.from < one.to) list.push({ section, a: one.train.id, b: two.train.id, from: Math.max(one.from, two.from), to: Math.min(one.to, two.to) });
      }
    });
  }
  return list;
};

/* The shortest wait that clears the track, for a train that has not left the station before it. */
export const answer = (conflict: Conflict, holds: Holds, now: number) => {
  const options = [conflict.a, conflict.b].flatMap((id) => {
    const train = trains.find((one) => one.id === id)!;
    const up = train.to > train.from;
    const station = up ? conflict.section : conflict.section + 1;
    if (run(train, holds).find((stop) => stop.station === station)!.leave <= now) return [];
    for (let minutes = 1; minutes <= 90; minutes += 1) {
      const held = { ...holds, [id]: { ...holds[id], [station]: (holds[id]?.[station] ?? 0) + minutes } };
      if (!conflicts(held).length) return [{ id, station, minutes }];
    }
    return [];
  });
  return options.sort((one, two) => one.minutes - two.minutes)[0];
};

/* Where a train is at a time, in kilometres from Brackwater. */
export const place = (stops: Stop[], now: number) => {
  const first = stops[0]!;
  const last = stops.at(-1)!;
  if (now <= first.leave) return { km: stations[first.station]!.km, text: now < first.leave ? `leaves ${stations[first.station]!.name} at ${clock(first.leave)}` : `leaves ${stations[first.station]!.name}` };
  if (now >= last.arrive) return { km: stations[last.station]!.km, text: `is in ${stations[last.station]!.name}` };
  const next = stops.findIndex((stop) => stop.arrive > now);
  const before = stops[next - 1]!;
  const after = stops[next]!;
  if (now <= before.leave) return { km: stations[before.station]!.km, text: `stands in ${stations[before.station]!.name} until ${clock(before.leave)}` };
  const share = (now - before.leave) / (after.arrive - before.leave);
  const [a, b] = [stations[before.station]!, stations[after.station]!];
  return { km: a.km + (b.km - a.km) * share, text: `runs to ${b.name}, due ${clock(after.arrive)}` };
};

/* Coaches and beds. Names are made from two short lists, always the same ones. */
const first = ['Ada', 'Bram', 'Cleo', 'Dov', 'Edda', 'Finn', 'Greta', 'Hugo', 'Ines', 'Jaro', 'Kaja', 'Leon', 'Mira', 'Nils', 'Oda', 'Pavel', 'Rosa', 'Sven', 'Tilda', 'Ute', 'Vito', 'Wanda', 'Yara', 'Zeno'];
const second = ['Abel', 'Brandt', 'Corso', 'Dahl', 'Ekman', 'Faber', 'Grau', 'Holm', 'Iversen', 'Jansky', 'Kolb', 'Lund', 'Moreau', 'Novak', 'Orlow', 'Pohl', 'Quist', 'Rossi', 'Sand', 'Thorn', 'Ulm', 'Vance', 'Weiss', 'Zander'];
const drinks = ['tea', 'coffee', 'cocoa', 'nothing'];
export const coaches = [
  { id: '21', kind: 'Sleeper', rooms: 10, beds: ['upper', 'lower'] },
  { id: '22', kind: 'Couchette', rooms: 9, beds: ['top left', 'top right', 'low left', 'low right'] },
  { id: '23', kind: 'Couchette', rooms: 9, beds: ['top left', 'top right', 'low left', 'low right'] },
];
export interface Guest { id: string; train: string; name: string; to: number; drink: string; before: number }

const dice = (seed: number) => () => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};
export const bed = (coach: string, room: number, place: number) => `${coach}-${room}-${place}`;
const plan = () => {
  const guests: Guest[] = [];
  const places: Record<string, string> = {};
  for (const train of trains) {
    const roll = dice(Number(train.id) * 7);
    const full = 0.55 + roll() * 0.35;
    const step = train.to > train.from ? 1 : -1;
    const targets = Array.from({ length: Math.abs(train.to - train.from) }, (_, index) => train.from + step * (index + 1)).filter((_, index, all) => index >= all.length - 3);
    for (const coach of coaches) {
      for (let room = 1; room <= coach.rooms; room += 1) {
        const target = targets[Math.floor(roll() ** 0.6 * targets.length)]!;
        const family = second[Math.floor(roll() * second.length)]!;
        coach.beds.forEach((_, index) => {
          if (roll() > full) return;
          const id = `${train.id}-${guests.length}`;
          const together = roll() > 0.45;
          guests.push({ id, train: train.id, name: `${first[Math.floor(roll() * first.length)]} ${together ? family : second[Math.floor(roll() * second.length)]}`, to: target, drink: drinks[Math.floor(roll() * drinks.length)]!, before: [20, 30, 45][Math.floor(roll() * 3)]! });
          places[`${train.id}/${bed(coach.id, room, index)}`] = id;
        });
      }
    }
  }
  return { guests, places };
};
export const { guests, places } = plan();

/* The last four weeks: minutes late at the last station, and beds sold out of a hundred. */
export const nights = (() => {
  const roll = dice(90210);
  return Array.from({ length: 28 }, (_, index) => {
    const day = new Date(Date.UTC(2027, 0, 4 + index));
    const weekend = [5, 6].includes(day.getUTCDay());
    return {
      day: day.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }),
      late: trains.map((train) => ({ id: train.id, minutes: Math.max(0, Math.round(-6 + roll() ** 3 * (index === 16 ? 160 : 62))) })),
      sold: { Sleeper: Math.round((weekend ? 82 : 58) + roll() * 18), Couchette: Math.round((weekend ? 74 : 41) + roll() * 22) },
    };
  });
})();
