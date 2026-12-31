/* Noise between the stations and four soft notes on them, made in the browser. Off until asked for. */
export const sound = () => {
  let context: AudioContext | undefined;
  let hiss: GainNode | undefined;
  let music: GainNode | undefined;
  let notes: number[] = [];
  let timer = 0;
  let beat = 0;
  let on = false;
  let signal = 1;

  const level = () => {
    if (!context || !hiss || !music) return;
    hiss.gain.setTargetAtTime(on ? 0.05 * (1 - signal) + 0.002 : 0, context.currentTime, 0.04);
    music.gain.setTargetAtTime(on ? 0.13 * signal * signal : 0, context.currentTime, 0.04);
  };
  const play = () => {
    if (!context || !music || !notes.length) return;
    const tone = context.createOscillator();
    const shape = context.createGain();
    tone.type = 'triangle';
    tone.frequency.value = notes[beat % notes.length]!;
    shape.gain.setValueAtTime(0, context.currentTime);
    shape.gain.linearRampToValueAtTime(1, context.currentTime + 0.03);
    shape.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.75);
    tone.connect(shape).connect(music);
    tone.start();
    tone.stop(context.currentTime + 0.8);
    beat += 1;
  };
  const start = () => {
    context = new AudioContext();
    hiss = context.createGain();
    music = context.createGain();
    hiss.gain.value = 0;
    music.gain.value = 0;
    const small = context.createBiquadFilter();
    small.type = 'bandpass';
    small.frequency.value = 1100;
    small.Q.value = 0.5;
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) data[index] = Math.random() * 2 - 1;
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    noise.connect(hiss).connect(small);
    music.connect(small);
    small.connect(context.destination);
    noise.start();
  };
  return {
    toggle: () => {
      on = !on;
      if (on && !context) start();
      void context?.resume();
      clearInterval(timer);
      if (on) timer = window.setInterval(play, 420);
      level();
      return on;
    },
    tune: (strength: number, tune: number[]) => {
      signal = strength;
      notes = tune;
      level();
    },
  };
};
