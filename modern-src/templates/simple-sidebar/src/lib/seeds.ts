/*
 * The seeds. All weeks count from the last frost, minus is before it: `under` is sowing on the window sill, `out` is
 * sowing outside, `move` is planting out, `pick` is the harvest or the time of flowers. Depth and distance in centimetres.
 * These are rules of thumb. `back` says how easily the seeds can be brought back.
 */
export type Span = [number, number];
export interface Seed { id: string; drawer: string; name: string; under?: Span; out?: Span; move?: Span; pick: Span; deep: number; apart: number; back: 'easy' | 'care' | 'long'; tip: string; packet: string }

export const seeds: Seed[] = [
  { id: 'pea', drawer: 'beans', name: 'Pea', out: [-8, 0], pick: [6, 13], deep: 4, apart: 5, back: 'easy', packet: '#cfe6a4', tip: 'Push some twigs into the ground beside them. They want to hold on to something from the first week.' },
  { id: 'french-bean', drawer: 'beans', name: 'French bean', out: [1, 8], pick: [10, 18], deep: 4, apart: 15, back: 'easy', packet: '#ffd9e3', tip: 'Cold, wet soil makes them rot. A week later is better than a week earlier.' },
  { id: 'broad-bean', drawer: 'beans', name: 'Broad bean', out: [-10, -4], pick: [8, 13], deep: 5, apart: 20, back: 'care', packet: '#d9e6f7', tip: 'Pinch out the tops when the first pods show. The black flies like them, and so do you, in butter.' },
  { id: 'carrot', drawer: 'roots', name: 'Carrot', out: [-4, 7], pick: [10, 24], deep: 1, apart: 4, back: 'long', packet: '#cfeaf0', tip: 'It takes up to three weeks until you see anything. Mark the row, or you will dig it over.' },
  { id: 'beetroot', drawer: 'roots', name: 'Beetroot', out: [-3, 8], pick: [9, 22], deep: 2, apart: 10, back: 'long', packet: '#f7d9e4', tip: 'One seed is a small ball of several. Thin them out and eat what you pull.' },
  { id: 'radish', drawer: 'roots', name: 'Radish', out: [-6, 12], pick: [-1, 17], deep: 1, apart: 3, back: 'care', packet: '#dff0d2', tip: 'Sow a little every two weeks. Nobody needs sixty radishes on one day.' },
  { id: 'lettuce', drawer: 'leaves', name: 'Lettuce', under: [-8, -4], out: [-3, 10], pick: [4, 18], deep: 0.5, apart: 25, back: 'easy', packet: '#fbe2b8', tip: 'It needs light to come up. Press the seeds down and hardly cover them.' },
  { id: 'spinach', drawer: 'leaves', name: 'Spinach', out: [-7, -1], pick: [0, 8], deep: 2, apart: 8, back: 'care', packet: '#f6d3cd', tip: 'When the days get long it runs to seed. Sow early, or wait until August.' },
  { id: 'kale', drawer: 'leaves', name: 'Kale', under: [-4, 0], out: [-1, 6], pick: [16, 33], deep: 1, apart: 45, back: 'long', packet: '#d6def3', tip: 'It is better after the first frost, and it is still there when everything else is gone.' },
  { id: 'tomato', drawer: 'fruit', name: 'Tomato', under: [-8, -6], move: [1, 3], pick: [11, 21], deep: 1, apart: 50, back: 'easy', packet: '#cbe7da', tip: 'Water the soil and never the leaves. Take out the side shoots while they are small.' },
  { id: 'pepper', drawer: 'fruit', name: 'Pepper', under: [-10, -8], move: [2, 4], pick: [13, 22], deep: 1, apart: 45, back: 'care', packet: '#dfe3f8', tip: 'It needs it warm to come up, about 25 degrees. The top of the fridge is a good place.' },
  { id: 'courgette', drawer: 'fruit', name: 'Courgette', under: [-4, -2], out: [1, 4], move: [1, 3], pick: [8, 19], deep: 2, apart: 90, back: 'care', packet: '#f8d2b4', tip: 'One plant feeds a family. Two plants feed the street.' },
  { id: 'basil', drawer: 'herbs', name: 'Basil', under: [-6, -2], move: [2, 4], pick: [5, 18], deep: 0.5, apart: 20, back: 'easy', packet: '#f3d6ee', tip: 'Always take the tip and not single leaves, then it gets bushy.' },
  { id: 'dill', drawer: 'herbs', name: 'Dill', out: [-2, 8], pick: [5, 16], deep: 1, apart: 15, back: 'easy', packet: '#fdf0a6', tip: 'It sows itself if you let one plant stand. Next year it decides where it wants to grow.' },
  { id: 'parsley', drawer: 'herbs', name: 'Parsley', under: [-10, -6], out: [-3, 4], pick: [9, 28], deep: 1, apart: 20, back: 'long', packet: '#d5e4fa', tip: 'Slow. Four weeks can pass before it shows. Do not sow it in the same place twice.' },
  { id: 'sunflower', drawer: 'flowers', name: 'Sunflower', under: [-3, -1], out: [0, 5], pick: [11, 20], deep: 2, apart: 40, back: 'easy', packet: '#bfe0f5', tip: 'Slugs love young plants. A collar cut from a plastic bottle helps for the first weeks.' },
  { id: 'nasturtium', drawer: 'flowers', name: 'Nasturtium', out: [0, 5], pick: [8, 22], deep: 2, apart: 25, back: 'easy', packet: '#d3ecc4', tip: 'In poor soil it flowers more. Flowers and leaves can be eaten and taste of pepper.' },
  { id: 'cornflower', drawer: 'flowers', name: 'Cornflower', out: [-6, 4], pick: [7, 17], deep: 1, apart: 20, back: 'easy', packet: '#ffe3cc', tip: 'Cut flowers bring new ones. Stop in August and let some of them make seeds.' },
];
