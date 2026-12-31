<script lang="ts">
  /* Who to wake, when and with what. The times follow the trains: a late train lets people sleep. */
  import { onMount } from 'svelte';
  import { clock, coaches, guests, run, stations, trains } from '../lib/night';
  import { load, save, store } from '../lib/store.svelte';

  onMount(load);
  let only = $state('all');
  let words = $state('');
  let open = $state(true);
  const ends = $derived(new Map(trains.map((train) => [train.id, new Map(run(train, store.holds).map((stop) => [stop.station, stop]))])));
  const beds = $derived(Object.fromEntries(Object.entries(store.places).map(([key, id]) => [id, key.split('/')[1]!.split('-')])));
  const all = $derived(
    guests
      .map((guest) => {
        const stop = ends.get(guest.train)!.get(guest.to)!;
        const [coach, room, index] = beds[guest.id]!;
        return { guest, at: stop.arrive - guest.before, plan: stop.planArrive - guest.before, bed: `${coach}, room ${room}, ${coaches.find((one) => one.id === coach)!.beds[Number(index)]}` };
      })
      .sort((a, b) => a.at - b.at),
  );
  const list = $derived(all.filter(({ guest }) => (only === 'all' || guest.train === only) && (!open || !store.done[guest.id]) && guest.name.toLowerCase().includes(words.trim().toLowerCase())));
  const cups = $derived(['tea', 'coffee', 'cocoa'].map((drink) => ({ drink, count: list.filter(({ guest }) => guest.drink === drink && !store.done[guest.id]).length })));
  let shown = $state(25);
</script>

<div class="head"><h1>Wake-ups</h1><p>Times move with the trains. Whoever sits on a late one sleeps longer.</p></div>
<div class="filters">
  <div class="field"><label for="only">Train</label><span class="field__select"><select id="only" bind:value={only} onchange={() => (shown = 25)}><option value="all">All trains</option>{#each trains as train}<option value={train.id}>{train.id} {train.name}</option>{/each}</select></span></div>
  <div class="field"><label for="who">Name</label><input id="who" type="search" bind:value={words} autocomplete="off" /></div>
  <label class="tick"><input type="checkbox" bind:checked={open} /> Hide who is awake</label>
</div>
<p class="cups" role="status"><strong>{list.length} to show.</strong> The galley makes {cups[0]!.count} tea, {cups[1]!.count} coffee and {cups[2]!.count} cocoa.</p>
{#if list.length}
  <table class="wake">
    <thead><tr><th scope="col">Awake</th><th scope="col">Time</th><th scope="col">Guest</th><th scope="col">Bed</th><th scope="col">Off in</th><th scope="col">Drink</th></tr></thead>
    <tbody>
      {#each list.slice(0, shown) as { guest, at, plan, bed } (guest.id)}
        <tr class:wake__done={store.done[guest.id]}>
          <td><input type="checkbox" aria-label={`${guest.name} is awake`} checked={Boolean(store.done[guest.id])} onchange={(event) => { store.done[guest.id] = event.currentTarget.checked; save(); }} /></td>
          <td><time>{clock(at)}</time>{#if at - plan > 2}<small>not {clock(plan)}</small>{/if}</td>
          <th scope="row">{guest.name}</th>
          <td>{guest.train}, coach {bed}</td><td>{stations[guest.to]!.name}</td><td>{guest.drink}</td>
        </tr>
      {/each}
    </tbody>
  </table>
  {#if list.length > shown}<p class="more"><button type="button" class="btn btn--quiet" onclick={() => (shown += 50)}>Show {Math.min(50, list.length - shown)} more</button></p>{/if}
{:else}<p class="empty">Nobody fits. Change the train or the name, or show who is awake already.</p>{/if}
