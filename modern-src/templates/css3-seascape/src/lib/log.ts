/*
 * The log of the watch, newest first. Everything in it is made up. `from` is where the wind comes from, `thing` is the
 * drawing on the water, see components/Water.astro.
 */
export interface Entry { date: string; watch: string; force: number; from: string; text: string; thing?: string; kind: 'Weather' | 'Boats' | 'Animals' | 'House' }

export const log: Entry[] = [
  { date: '21 March', watch: '06:00', force: 2, from: 'south-west', kind: 'Animals', thing: 'seals', text: 'Two seals on the outer rock. One waved, or scratched itself.' },
  { date: '20 March', watch: '18:00', force: 4, from: 'west', kind: 'Boats', thing: 'dinghy', text: 'A blue dinghy came home without its rudder and with very good spirits.' },
  { date: '19 March', watch: '12:00', force: 7, from: 'north-west', kind: 'Boats', thing: 'ferry', text: 'Ferry forty minutes late. The post got wet, the letters are drying on our stove.' },
  { date: '19 March', watch: '06:00', force: 8, from: 'north-west', kind: 'Weather', thing: 'spray', text: 'Spindrift up to the window. Glass at 991 and still falling.' },
  { date: '18 March', watch: '18:00', force: 6, from: 'west', kind: 'House', thing: 'bench', text: 'Tied down the bench. It was already on its way to the lighthouse.' },
  { date: '17 March', watch: '12:00', force: 3, from: 'south', kind: 'Animals', thing: 'porpoises', text: 'Porpoises, at least five, going east along the edge of the current.' },
  { date: '16 March', watch: '06:00', force: 0, from: '', kind: 'Weather', thing: 'island', text: 'Nothing. The island stood upside down in the water until nine.' },
  { date: '14 March', watch: '18:00', force: 5, from: 'south-west', kind: 'Boats', thing: 'kites', text: 'Three kites up, two came down where they wanted to.' },
  { date: '12 March', watch: '12:00', force: 9, from: 'north', kind: 'House', thing: 'vane', text: 'Lost four slates and the weather vane. Found the weather vane.' },
  { date: '11 March', watch: '06:00', force: 10, from: 'north', kind: 'Weather', thing: 'storm', text: 'The sea is white as far as we can see, which is not far. Nobody is out. Good.' },
];
