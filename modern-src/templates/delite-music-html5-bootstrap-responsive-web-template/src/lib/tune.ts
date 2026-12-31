/*
 * A tune is eight beats. Every beat is a place on the stave, from 0 (the bottom line) to 8 (the top
 * line), or -1 for silence. As text it is short enough for an address: "piano.24654230".
 */
import type { Name } from '../site.config';

export const notes = ['E', 'F', 'G', 'A', 'B', 'high C', 'high D', 'high E', 'high F'];
const pitch = [329.63, 349.23, 392, 440, 493.88, 523.25, 587.33, 659.25, 698.46];

export const write = (what: Name, tune: number[]) => `${what}.${tune.map((place) => (place < 0 ? '-' : place)).join('')}`;
export const read = (text: string | null): { what: Name; tune: number[] } | undefined => {
  const found = /^(piano|guitar|violin|clarinet)\.([0-8-]{8})$/.exec(text ?? '');
  return found ? { what: found[1] as Name, tune: [...found[2]!].map((sign) => (sign === '-' ? -1 : Number(sign))) } : undefined;
};

/* Every instrument is one oscillator behind a filter: its wave, how fast it speaks and how it fades. */
const voices: Record<Name, { wave: OscillatorType; octave: number; attack: number; hold: boolean; bright: number; dark: number; shake: number; loud: number }> = {
  piano: { wave: 'triangle', octave: 1, attack: 0.005, hold: false, bright: 5200, dark: 900, shake: 0, loud: 0.5 },
  guitar: { wave: 'sawtooth', octave: 0.5, attack: 0.003, hold: false, bright: 3400, dark: 350, shake: 0, loud: 0.34 },
  violin: { wave: 'sawtooth', octave: 1, attack: 0.09, hold: true, bright: 2600, dark: 2300, shake: 6, loud: 0.16 },
  clarinet: { wave: 'square', octave: 0.5, attack: 0.045, hold: true, bright: 1500, dark: 1300, shake: 1.5, loud: 0.16 },
};

export const sound = (audio: AudioContext, what: Name, place: number, at: number, length: number) => {
  const voice = voices[what];
  const [wave, filter, level] = [audio.createOscillator(), audio.createBiquadFilter(), audio.createGain()];
  const end = at + (voice.hold ? length * 0.96 : length * 2.2);
  wave.type = voice.wave;
  wave.frequency.value = pitch[place]! * voice.octave;
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(voice.bright, at);
  filter.frequency.exponentialRampToValueAtTime(voice.dark, end);
  level.gain.setValueAtTime(0.0001, at);
  level.gain.exponentialRampToValueAtTime(voice.loud, at + voice.attack);
  if (voice.hold) level.gain.setValueAtTime(voice.loud, end - 0.08);
  level.gain.exponentialRampToValueAtTime(0.0001, end);
  if (voice.shake) {
    const [slow, depth] = [audio.createOscillator(), audio.createGain()];
    slow.frequency.value = 5.4;
    depth.gain.value = voice.shake;
    slow.connect(depth).connect(wave.frequency);
    slow.start(at + 0.12);
    slow.stop(end);
  }
  wave.connect(filter).connect(level).connect(audio.destination);
  wave.start(at);
  wave.stop(end + 0.02);
};
