<script lang="ts">
  /* A boat calls on the radio: its size decides at once which berths are left for it. */
  import { onMount } from 'svelte';
  import { against, berths, clock, metres, money, rate, start, type Boat } from '../lib/harbour';
  import { load, save, store } from '../lib/store.svelte';

  onMount(load);
  let name = $state('');
  let skipper = $state('');
  let kind = $state<Boat['kind']>('sail');
  let long = $state<number | null>(9.5);
  let wide = $state<number | null>(3.2);
  let deep = $state<number | null>(1.6);
  let nights = $state<number | null>(2);
  let dries = $state(false);
  let tried = $state(false);
  let done = $state('');
  let id = $state('');
  const size = $derived({ long: long ?? 99, wide: wide ?? 99, deep: deep ?? 99, dries });
  const taken = $derived(new Set(Object.values(store.where)));
  const free = $derived(berths.filter((berth) => !taken.has(berth.id)).map((berth) => ({ berth, why: against(size, berth, store.hour) })));
  const fits = $derived(free.filter(({ why }) => !why));
  const range = (value: number | null, from: number, to: number) => (value === null || value < from || value > to ? `Write a number from ${from} to ${to}.` : '');
  const wrong = $derived({ name: name.trim() ? '' : 'Ask for the name of the boat.', skipper: skipper.trim() ? '' : 'Ask who steers it.', long: range(long, 3, 20), wide: range(wide, 1, 6), deep: range(deep, 0.2, 4), nights: range(nights, 1, 60) });
  const note = (key: keyof typeof wrong) => (tried ? wrong[key] : '');
  const send = (event: SubmitEvent) => {
    event.preventDefault();
    tried = true;
    const first = Object.entries(wrong).find(([, text]) => text);
    if (first) { document.getElementById(first[0])?.focus(); return; }
    id = `new-${Date.now()}`;
    store.added.push({ id, name: name.trim(), kind, long: long!, wide: wide!, deep: deep!, dries, skipper: skipper.trim(), from: 'the radio', nights: nights!, season: false, due: Math.max(start, store.hour) });
    store.chosen = id;
    save();
    done = name.trim();
    name = skipper = '';
    tried = false;
  };
</script>

{#snippet number(key: 'long' | 'wide' | 'deep' | 'nights', label: string, value: number | null, set: (value: number | null) => void, step: string)}
  <div class="field"><label for={key}>{label}</label><input id={key} type="number" inputmode="decimal" {step} value={value} oninput={(event) => set(event.currentTarget.value === '' ? null : Number(event.currentTarget.value))} aria-describedby={`${key}-error`} aria-invalid={Boolean(note(key))} /><p class="field__error" id={`${key}-error`}>{note(key)}</p></div>
{/snippet}

<h1>Write in a boat</h1>
<div class="arrive">
  <form class="form" novalidate onsubmit={send} aria-label="A boat that comes in">
    <div class="field"><label for="name">Boat</label><input id="name" bind:value={name} autocomplete="off" aria-describedby="name-error" aria-invalid={Boolean(note('name'))} /><p class="field__error" id="name-error">{note('name')}</p></div>
    <div class="field"><label for="skipper">Skipper</label><input id="skipper" bind:value={skipper} autocomplete="off" aria-describedby="skipper-error" aria-invalid={Boolean(note('skipper'))} /><p class="field__error" id="skipper-error">{note('skipper')}</p></div>
    <fieldset class="chips"><legend>Kind</legend>{#each ['sail', 'motor', 'fishing'] as one}<label><input type="radio" name="kind" value={one} bind:group={kind} /><span>{one[0]!.toUpperCase() + one.slice(1)}</span></label>{/each}</fieldset>
    <div class="arrive__size">
      {@render number('long', 'Long, m', long, (value) => (long = value), '0.1')}
      {@render number('wide', 'Wide, m', wide, (value) => (wide = value), '0.1')}
      {@render number('deep', 'Deep, m', deep, (value) => (deep = value), '0.1')}
      {@render number('nights', 'Nights', nights, (value) => (nights = value), '1')}
    </div>
    <label class="tick"><input type="checkbox" bind:checked={dries} /> It may stand on the ground when the water goes</label>
    <div class="form__end"><button type="submit" class="btn">Put it on the list</button></div>
    <p class="form__done" role="status">{#if done}{done} is on the list. <a class="link" href="index.html">Find a berth on the chart</a>{/if}</p>
  </form>
  <section aria-labelledby="fits" aria-live="polite">
    <h2 id="fits">{fits.length ? `Fits in ${fits.length} of ${free.length} empty berths` : 'Fits in no empty berth'}</h2>
    <p>{long && nights ? `${nights} ${nights === 1 ? 'night' : 'nights'} at ${money(rate)} for a metre: ${money(long * nights * rate)}.` : 'The price needs the length and the nights.'} The water is checked from {clock(store.hour)} today until midnight tomorrow.</p>
    <ul class="why why--all">{#each free as { berth, why }}<li class:why__yes={!why}><strong>{berth.id}</strong> {why || `fits, up to ${metres(berth.long)}`}</li>{/each}</ul>
  </section>
</div>
