/* The blend: the three chosen oils, how they are read aloud and where the choice is kept. */
import { notes, oils, start } from '../site.config';

const key = 'aroma-oils';

export type Oil = (typeof oils)[number];

export const pick = (ids: string[]): Oil[] =>
  notes.map((note, index) => oils.find((oil) => oil.note === note.id && ids.includes(oil.id)) ?? oils.find((oil) => oil.id === start[index])!);

export const title = ([top, , base]: Oil[]) => `${top.word} ${base.word}`;

const small = (text: string) => text.toLowerCase();

export const tale = ([top, heart, base]: Oil[]) =>
  `First ${small(top.name)}, then a long time of ${small(heart.name)}. The ${small(base.name)} goes home with you.`;

export const saved = () => {
  try {
    return (localStorage.getItem(key) ?? '').split(',').filter(Boolean);
  } catch {
    return [];
  }
};

export const save = (ids: string[]) => {
  try {
    localStorage.setItem(key, ids.join(','));
  } catch {
    /* Without storage the choice still travels in the address of the next page. */
  }
};
