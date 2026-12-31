<script lang="ts">
  /*
   * The stave you can play. Every beat is a slider: up and down move the note, Delete makes a rest.
   * A click puts the note where you point and a second click on it takes it away.
   */
  import { onMount } from 'svelte';
  import { instruments, type Name } from '../site.config';
  import { notes, read, sound, write } from '../lib/tune';
  import Instrument from './Instrument.svelte';

  let what = $state<Name>('piano');
  let tune = $state([2, 4, 6, 5, 4, 2, 3, 0]);
  let slow = $state(false);
  let playing = $state(false);
  let beat = $state(-1);
  let audio: AudioContext | undefined;
  let timer = 0;

  const length = $derived(slow ? 0.62 : 0.36);
  const say = (place: number) => (place < 0 ? 'rest' : notes[place]);

  const ready = async () => {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') await audio.resume();
    return audio;
  };

  const put = async (index: number, place: number) => {
    tune[index] = Math.max(-1, Math.min(8, place));
    if (!playing && tune[index]! >= 0) sound(await ready(), what, tune[index]!, audio!.currentTime + 0.02, 0.4);
  };

  const point = (event: MouseEvent, index: number) => {
    if (event.detail === 0) return;
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const place = Math.round(((box.bottom - event.clientY) / box.height) * 12 - 2);
    const near = Math.max(0, Math.min(8, place));
    put(index, tune[index] === near ? -1 : near);
  };

  const press = (event: KeyboardEvent, index: number) => {
    const place = tune[index]!;
    const next = { ArrowUp: place + 1, ArrowRight: place + 1, ArrowDown: place - 1, ArrowLeft: place - 1, Home: 0, End: 8, Delete: -1, Backspace: -1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    put(index, next);
  };

  const step = () => {
    beat = (beat + 1) % 8;
    if (audio && tune[beat]! >= 0) sound(audio, what, tune[beat]!, audio.currentTime + 0.03, length);
    timer = window.setTimeout(step, length * 1000);
  };
  const stop = () => {
    clearTimeout(timer);
    playing = false;
    beat = -1;
  };
  const toggle = async () => {
    if (playing) return stop();
    playing = true;
    await ready();
    step();
  };
  const surprise = () => {
    let place = 2 + Math.floor(Math.random() * 4);
    tune = tune.map(() => {
      place = Math.max(0, Math.min(8, place + [-2, -1, -1, 1, 1, 2, 3][Math.floor(Math.random() * 7)]!));
      return Math.random() < 0.14 ? -1 : place;
    });
  };

  onMount(() => {
    const saved = read(new URLSearchParams(location.search).get('tune'));
    if (saved) ({ what, tune } = saved);
    const leave = () => document.hidden && stop();
    document.addEventListener('visibilitychange', leave);
    return () => (stop(), document.removeEventListener('visibilitychange', leave));
  });
</script>

<div class="player">
  <div class="stave" data-playing={playing || undefined}>
    <div class="stave__tool"><Instrument {what} /></div>
    <div class="stave__beats" role="group" aria-label="Eight beats on a stave">
      {#each tune as place, index (index)}
        <div class="beat" class:beat--now={beat === index} role="slider" tabindex="0" aria-orientation="vertical" aria-label={`Beat ${index + 1}`} aria-valuemin="0" aria-valuemax="9" aria-valuenow={place + 1} aria-valuetext={say(place)} onclick={(event) => point(event, index)} onkeydown={(event) => press(event, index)}>
          {#if place < 0}<i class="rest"></i>{:else}<i class="note" class:note--down={place > 4} style={`bottom:${((place + 2) / 12) * 100}%`}></i>{/if}
        </div>
      {/each}
    </div>
  </div>
  <div class="player__desk">
    <button class="btn player__play" type="button" onclick={toggle}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={playing ? 'M4 4h16v16H4z' : 'M5 2l17 10L5 22z'} fill="currentColor" /></svg>{playing ? 'Stop' : 'Play it'}</button>
    <fieldset class="voices">
      <legend class="sr-only">Instrument</legend>
      {#each instruments as entry (entry.id)}
        <label style={`--band:var(--${entry.id})`}><input type="radio" name="what" value={entry.id} bind:group={what} /><span>{entry.name}</span></label>
      {/each}
    </fieldset>
    <label class="tick"><input type="checkbox" bind:checked={slow} />Slowly</label>
    <button class="plain" type="button" onclick={surprise}>Surprise me</button>
    <a class="plain" href={`contact.html?tune=${write(what, tune)}`}>Bring this tune to a lesson</a>
  </div>
</div>
