<script lang="ts">
  /* The desk: the chart, the tide, what needs care and the chosen boat with the berths that fit. */
  import { onMount } from 'svelte';
  import { against, berths, clock, day, lowest, metres, money, price, touches, under } from '../lib/harbour';
  import { all, change, load, save, store } from '../lib/store.svelte';
  import Chart from './Chart.svelte';
  import Tide from './Tide.svelte';

  onMount(load);
  const boats = $derived(all());
  const boat = $derived(boats.find((one) => one.id === store.chosen));
  const berth = $derived(boat && berths.find((one) => one.id === store.where[boat.id]));
  const at = (id: string) => berths.find((one) => one.id === store.where[id])!;
  const care = $derived(
    boats.flatMap((one) => {
      if (!store.where[one.id] || one.dries) return [];
      const hour = touches(one, at(one.id), store.hour);
      return hour === undefined ? [] : [{ one, hour }];
    }).sort((a, b) => a.hour - b.hour),
  );
  const due = $derived(boats.filter((one) => !store.where[one.id]).sort((a, b) => (a.due ?? 0) - (b.due ?? 0)));
  const taken = $derived(new Set(Object.values(store.where)));
  const checked = $derived(boat ? berths.filter((one) => !taken.has(one.id)).map((one) => ({ one, why: against(boat, one, store.hour) })) : []);
  const fits = $derived(checked.filter(({ why }) => !why).sort((a, b) => a.one.long - b.one.long || a.one.depth - b.one.depth));
  const low = $derived(lowest(store.hour));
  const choose = (id: string) => { store.chosen = id; save(); };
  const give = (id: string) => {
    const one = boat!;
    change(`${one.name} lies in ${id} now.`, () => { store.where[one.id] = id; });
  };
  const leave = () => {
    const one = boat!;
    change(`${one.name} has left the harbour.`, () => { delete store.where[one.id]; store.gone.push(one.id); store.chosen = ''; });
  };
</script>

<h1 class="sr-only">Harbour</h1>
<div class="desk">
  <div class="desk__sea"><Chart onberth={give} free={Boolean(boat)} /><Tide {boat} /></div>
  <div class="desk__side">
    <section aria-labelledby="care">
      <h2 id="care">{care.length ? 'Will touch the ground' : 'Everybody floats'}</h2>
      {#if care.length}<ul class="rows">{#each care as { one, hour }}<li><button type="button" class="row row--care" aria-pressed={store.chosen === one.id} onclick={() => choose(one.id)}><strong>{one.name}</strong><span>in {store.where[one.id]}, {hour <= store.hour ? 'now' : `at ${clock(hour)} ${day(hour)}`}</span></button></li>{/each}</ul>
      {:else}<p>No keel touches the ground before midnight tomorrow.</p>{/if}
    </section>
    <section aria-labelledby="due">
      <h2 id="due">Coming in</h2>
      {#if due.length}<ul class="rows">{#each due as one}<li><button type="button" class="row" aria-pressed={store.chosen === one.id} onclick={() => choose(one.id)}><strong>{one.name}</strong><span>{clock(one.due ?? store.hour)}, {metres(one.long)} long, {metres(one.deep)} deep</span></button></li>{/each}</ul>
      {:else}<p>Nobody is waiting. <a class="link" href="arrive.html">Write in a boat</a></p>{/if}
    </section>
    <section class="one" aria-labelledby="one" aria-live="polite">
      {#if boat}
        <h2 id="one">{boat.name}</h2>
        <p>{boat.skipper}, {boat.season ? 'has a berth for the season' : berth ? `from ${boat.from}, ${boat.nights} nights, ${money(price(boat))}` : `stays ${boat.nights} nights, ${money(price(boat))}`}</p>
        <dl><div><dt>Long</dt><dd>{metres(boat.long)}</dd></div><div><dt>Wide</dt><dd>{metres(boat.wide)}</dd></div><div><dt>Deep</dt><dd>{metres(boat.deep)}</dd></div></dl>
        {#if berth}<p>In {berth.id} with {metres(Math.max(0, under(boat, berth, store.hour)))} under the keel. {boat.dries ? 'It may dry out, it has two keels.' : under(boat, berth, low.hour) < 0 ? `At ${clock(low.hour)} ${day(low.hour)} it is ${metres(-under(boat, berth, low.hour))} short.` : `At the lowest water, ${clock(low.hour)} ${day(low.hour)}, there are ${metres(under(boat, berth, low.hour))}.`}</p>{/if}
        <h3>{fits.length ? (berth ? 'Could also lie in' : 'Fits in') : 'No empty berth fits'}</h3>
        <ul class="give">{#each fits as { one }}<li><button type="button" class="btn" aria-label={`Give berth ${one.id} to ${boat.name}`} onclick={() => give(one.id)}>{one.id}</button></li>{/each}</ul>
        <details><summary>Why not the others</summary><ul class="why">{#each checked.filter(({ why }) => why) as { one, why }}<li><strong>{one.id}</strong> {why}</li>{/each}</ul></details>
        {#if berth && !boat.season}<p><button type="button" class="link" onclick={leave}>{boat.name} has left</button></p>{/if}
      {:else}<h2 id="one">No boat chosen</h2><p>Choose one on the chart or in a list.</p>{/if}
    </section>
  </div>
</div>
