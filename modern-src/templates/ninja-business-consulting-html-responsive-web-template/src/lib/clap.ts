/* A clap in a room, made in the browser: a short crack and the tail that the room adds to it. */
let context: AudioContext | undefined;
export const clap = (seconds: number) => {
  context ??= new AudioContext();
  void context.resume();
  const long = Math.max(0.25, seconds * 1.1);
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * long), context.sampleRate);
  const data = buffer.getChannelData(0);
  /* The level falls by 60 dB in the reverberation time, 6.9 is the logarithm of a thousand. */
  for (let index = 0; index < data.length; index += 1) {
    const time = index / context.sampleRate;
    data[index] = (Math.random() * 2 - 1) * (Math.exp(-time * 260) + 0.22 * Math.exp((-6.9 * time) / seconds));
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  const tone = context.createBiquadFilter();
  tone.type = 'bandpass';
  tone.frequency.value = 1400;
  tone.Q.value = 0.6;
  const volume = context.createGain();
  volume.gain.value = 0.7;
  source.connect(tone).connect(volume).connect(context.destination);
  source.start();
};
