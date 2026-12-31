/*
 * The sums of a slotted carton. The sheet is two lengths, two widths and a strip for the glue across,
 * and the height with half a width of flap above and below. Prices are sample prices.
 */
export interface Size { l: number; w: number; h: number }
export interface Board { id: string; name: string; mm: number; grams: number; rate: number; upTo: number }

export const TAB = 35;

export const sheet = ({ l, w, h }: Size) => {
  const across = 2 * l + 2 * w + TAB;
  const down = h + w;
  return { across, down, area: (across * down) / 1e6 };
};

export const boardFor = (kg: number, size: Size, boards: Board[]) => {
  const heavy = boards.findIndex((board) => kg <= board.upTo);
  const large = sheet(size).area > 2.2 ? 2 : sheet(size).area > 0.9 ? 1 : 0;
  return boards[Math.max(heavy < 0 ? boards.length - 1 : heavy, large)];
};

export const price = (size: Size, board: Board, pieces: number) => {
  const each = sheet(size).area * board.rate * (pieces >= 500 ? 0.72 : pieces >= 100 ? 0.86 : 1) + 0.3;
  return each + 24 / pieces;
};

/** Couriers charge for the room a parcel takes: cubic centimetres divided by 5000. */
export const roomWeight = ({ l, w, h }: Size) => (l * w * h) / 5e6;
export const boxWeight = (size: Size, board: Board) => (sheet(size).area * board.grams) / 1000;
