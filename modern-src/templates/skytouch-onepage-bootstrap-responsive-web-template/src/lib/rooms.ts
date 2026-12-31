/* What can be seen behind a window. Each drawing stands on the lower edge of a field of 100 by 120. */
export const rooms: Record<string, string> = {
  empty: '',
  cat: '<path d="M30 120V92c0-20 12-30 24-30 4-8 2-16 2-22l8 7h8l8-7c2 12 0 22-6 26 6 10 8 26 8 54zM82 118c14 0 18-12 12-26" fill="var(--inside)" stroke="var(--inside)" stroke-width="3"/>',
  plant: '<path d="M34 120l4-26h26l4 26z" fill="var(--inside)"/><path d="M51 94V56M51 80C36 76 26 64 24 46c16 2 26 14 27 30M51 72c2-18 12-30 28-34 2 20-10 32-28 36M51 58c-8-12-8-24 0-36 8 12 8 24 0 36" fill="none" stroke="var(--inside)" stroke-width="5"/>',
  desk: '<path d="M0 96h100v5H0zM56 60h34v26H56zM70 86h6v10h-6zM18 120V84c0-8 5-12 12-12s12 4 12 12v36zM30 50a10 10 0 100 20 10 10 0 000-20z" fill="var(--inside)"/>',
  wave: '<path d="M34 120V70c0-10 6-14 16-14s16 4 16 14v50zM50 30a11 11 0 100 22 11 11 0 000-22zM64 62l18-26 7 5-20 32z" fill="var(--inside)"/>',
  lamp: '<path d="M50 0v34" stroke="var(--inside)" stroke-width="3"/><path d="M28 56c2-14 10-22 22-22s20 8 22 22z" fill="var(--inside)"/><path d="M42 58h16l22 62H20z" fill="var(--inside)" fill-opacity=".16"/>',
  meeting: '<path d="M10 92h80v6H10zM46 98h8v22h-8zM18 90V72c0-14 18-14 18 0v18zM27 44a9 9 0 100 18 9 9 0 000-18zM64 90V72c0-14 18-14 18 0v18zM73 44a9 9 0 100 18 9 9 0 000-18z" fill="var(--inside)"/>',
  blind: '<path d="M0 6h100v5H0zM0 18h100v5H0zM0 30h100v5H0zM0 42h100v5H0zM0 54h100v5H0zM84 59v26" fill="var(--inside)" stroke="var(--inside)" stroke-width="1"/>',
  notes: '<path d="M18 26h18v18H18zM42 22h18v18H42zM66 30h18v18H66zM24 52h18v18H24zM54 56h18v18H54z" fill="var(--inside)"/>',
};
export const strips = [
  ['wave', 'desk', 'empty', 'plant', 'blind', 'lamp'],
  ['meeting', 'plant', 'notes', 'desk', 'empty', 'cat'],
  ['blind', 'cat', 'desk', 'lamp', 'plant', 'empty'],
  ['desk', 'empty', 'wave', 'notes', 'meeting', 'plant'],
  ['plant', 'lamp', 'blind', 'cat', 'desk', 'notes'],
  ['empty', 'desk', 'meeting', 'wave', 'plant', 'blind'],
];
export const shapes: Record<string, (metres: number) => string> = {
  tower: (h) => `<path class="solid" d="M8 0V${-h}h30V0zM20 ${-h}v-9h4v9z"/>${Array.from({ length: Math.floor(h / 7) - 1 }, (_, i) => `<path class="holes" d="M11 ${-h + 5 + i * 7}h24v3H11z"/>`).join('')}`,
  silo: (h) => `<path class="solid" d="M0 0v${-h + 6}q9-8 18 0V0zM18 0v${-h + 6}q9-8 18 0V0zM36 0v${-h + 6}q9-8 18 0V0z"/><path class="holes" d="M17 0v${-h + 7}h2V0zM35 0v${-h + 7}h2V0z"/>`,
  light: (h) => `<path class="solid" d="M14 0l4-${h - 9}h12l4 ${h - 9}zM16 ${-h + 9}h16v-2H16zM19 ${-h + 7}h10v-6H19zM18 ${-h + 1}h12l-6-5z"/><path class="holes" d="M16.500 -12h15l-.700-7H17.200zM18 -25h12l-.500-6H18.500z"/>`,
  block: (h) => `<path class="solid" d="M0 0v${-h}h54V0z"/>${[0, 1, 2, 3].map((i) => `<path class="holes" d="M4 ${-h + 4 + i * 7}h46v3.500H4z"/>`).join('')}`,
  hall: (h) => `<path class="solid" d="M0 0v-10C6 ${-h - 4} 48 ${-h - 4} 54-10V0z"/><path class="holes" d="M8 0v-10C14 ${-h + 1} 40 ${-h + 1} 46-10V0h-3v-10h-6V0h-3v-10h-6V0h-3v-10h-6V0h-3v-10h-6V0z"/>`,
};
