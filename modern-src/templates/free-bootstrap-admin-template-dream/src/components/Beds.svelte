<script lang="ts">
  /* The coaches of a train from above. A guest is moved by choosing the bed, then an empty one. */
  import { onMount } from 'svelte';
  import { bed, clock, coaches, guests, run, stations, trains } from '../lib/night';
  import { change, load, save, store } from '../lib/store.svelte';

  onMount(load);
  let chosen = $state('');
  let moving = $state(false);
  const train = $derived(trains.find((one) => one.id === store.train)!);
  const stops = $derived(run(train, store.holds));
  const of = $derived(new Map(guests.filter((guest) => guest.train === train.id).map((guest) => [guest.id, guest])));
  const targets = $derived([...new Set([...of.values()].map((guest) => guest.to))].sort((a, b) => Math.abs(a - train.from) - Math.abs(b - train.from)));
  const guest = $derived(of.get(chosen));
  const where = $derived(Object.keys(store.places).find((key) => store.places[key] === chosen)?.split('/')[1] ?? '');
  const say = (key: string) => {
    const [coach, room, index] = key.split('-');
    return `coach ${coach}, room ${room}, ${coaches.find((one) => one.id === coach)!.beds[Number(index)]}`;
  };
  const free = $derived(coaches.map((coach) => ({ id: coach.id, count: coach.rooms * coach.beds.length - Object.keys(store.places).filter((key) => key.startsWith(`${train.id}/${coach.id}-`)).length })));
  const move = (key: string) => {
    const name = guest!.name;
    const id = chosen;
    const old = `${train.id}/${where}`;
    moving = false;
    change(`${name} moves to ${say(key)}.`, () => {
      delete store.places[old];
      store.places[`${train.id}/${key}`] = id;
    });
  };
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && (moving = false)} />

<div class="head"><h1>Beds on train {train.id}</h1><p>{train.name}, {stations[train.from]!.name} to {stations[train.to]!.name}. Choose a bed to see who sleeps there.</p></div>
<div class="pick" role="group" aria-label="Choose a train">
  {#each trains as one}<button type="button" aria-pressed={store.train === one.id} onclick={() => { store.train = one.id; chosen = ''; moving = false; save(); }}><strong>{one.id}</strong><span>{one.name}</span></button>{/each}
</div>

<div class="guest" aria-live="polite">
  {#if guest}
    {@const stop = stops.find((one) => one.station === guest.to)!}
    <div><h2>{guest.name}</h2><p>{say(where)[0]!.toUpperCase() + say(where).slice(1)}</p></div>
    <p>Off in {stations[guest.to]!.name} at {clock(stop.arrive)}.<br />Wake at {clock(stop.arrive - guest.before)}, {guest.drink === 'nothing' ? 'no drink' : `with ${guest.drink}`}.</p>
    {#if moving}<p class="guest__do"><strong>Now choose an empty bed.</strong> <button type="button" class="btn btn--quiet" onclick={() => (moving = false)}>Leave it</button></p>
    {:else}<button type="button" class="btn guest__do" onclick={() => (moving = true)}>Move to another bed</button>{/if}
  {:else}<p>Nobody chosen. The shade of a bed shows where the guest gets off.</p>{/if}
  <ul class="key" aria-label="Shades">{#each targets as target, index}<li><i class={`bed--${index}`}></i>{stations[target]!.name}</li>{/each}<li><i class="bed--free"></i>Empty</li></ul>
</div>

{#each coaches as coach}
  <section class="coach" aria-labelledby={`coach-${coach.id}`}>
    <h2 id={`coach-${coach.id}`}>Coach {coach.id} <span>{coach.kind}, {free.find((one) => one.id === coach.id)!.count} beds empty</span></h2>
    <ol class="coach__body" style={`--rooms:${coach.rooms}`}>
      {#each Array.from({ length: coach.rooms }, (_, index) => index + 1) as room}
        <li class="room"><b>{room}</b>
          <div class="room__beds">
          {#each coach.beds as label, index}
            {@const key = bed(coach.id, room, index)}
            {@const here = of.get(store.places[`${train.id}/${key}`] ?? '')}
            {#if here}<button type="button" class={`bed bed--${targets.indexOf(here.to)}`} aria-pressed={chosen === here.id} aria-label={`${here.name}, room ${room}, ${label}`} onclick={() => { chosen = here.id; moving = false; }}><span>{here.name}</span></button>
            {:else if moving}<button type="button" class="bed bed--free bed--aim" aria-label={`Empty: room ${room}, ${label}`} onclick={() => move(key)}><span>Here</span></button>
            {:else}<span class="bed bed--free"><span class="sr-only">Empty: {label}</span></span>{/if}
          {/each}
          </div>
        </li>
      {/each}
    </ol>
  </section>
{/each}
