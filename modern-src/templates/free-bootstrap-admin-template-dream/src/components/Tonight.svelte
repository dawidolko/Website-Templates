<script lang="ts">
  /* The desk of the night: the graph, one train in detail, what has to be decided and the log. */
  import { onMount } from 'svelte';
  import { answer, clock, conflicts, dawn, guests, place, run, stations, trains } from '../lib/night';
  import { hold, load, save, store } from '../lib/store.svelte';
  import Graph from './Graph.svelte';

  onMount(load);
  let words = $state('');
  let wrong = $state('');
  const write = (event: SubmitEvent) => {
    event.preventDefault();
    wrong = words.trim() ? '' : 'Write what happened first.';
    if (wrong) return;
    store.log.unshift({ at: store.now, text: words.trim() });
    words = '';
    save();
  };
  const clashes = $derived(conflicts(store.holds));
  const train = $derived(trains.find((one) => one.id === store.train)!);
  const stops = $derived(run(train, store.holds));
  const late = (id: string) => {
    const end = run(trains.find((one) => one.id === id)!, store.holds).at(-1)!;
    return end.arrive - end.planArrive;
  };
  const plans = $derived(
    clashes.map((clash) => {
      const best = answer(clash, store.holds, store.now);
      if (!best) return { clash, best };
      const has = store.holds[best.id]?.[best.station] ?? 0;
      const end = run(trains.find((one) => one.id === best.id)!, { ...store.holds, [best.id]: { ...store.holds[best.id], [best.station]: has + best.minutes } }).at(-1)!;
      return { clash, best, total: has + best.minutes, end };
    }),
  );
  const soon = $derived(
    guests
      .flatMap((guest) => {
        const stop = run(trains.find((one) => one.id === guest.train)!, store.holds).find((one) => one.station === guest.to)!;
        return store.done[guest.id] ? [] : [{ guest, at: stop.arrive - guest.before }];
      })
      .filter(({ at }) => at >= store.now)
      .sort((a, b) => a.at - b.at)
      .slice(0, 5),
  );
</script>

<div class="head">
  <h1>Tonight at {clock(store.now)}</h1>
  <p>{clashes.length ? 'Two trains want the same track.' : 'Every train has its track for itself.'}</p>
</div>

{#each plans as { clash, best, total, end }}
  <section class="ask" aria-labelledby={`ask-${clash.section}`}>
    <h2 id={`ask-${clash.section}`}>{clash.a} and {clash.b} meet on one track</h2>
    <p>Between {stations[clash.section]!.name} and {stations[clash.section + 1]!.name}, from {clock(clash.from)} to {clock(clash.to)}.
      {#if best && end}If {best.id} waits in {stations[best.station]!.name}, it reaches {stations[end.station]!.name} at {clock(end.arrive)}, {end.arrive - end.planArrive} minutes late.{:else}Both have left the stations before it, so holding is no use now. Call the drivers.{/if}</p>
    {#if best}<button type="button" class="btn" onclick={() => hold(best.id, best.station, stations[best.station]!.name, total!)}>Hold {best.id} for {best.minutes} minutes</button>{/if}
  </section>
{/each}

<section class="desk" aria-label="Trains on the line">
  <Graph />
  <label class="now"><span>Time of the night</span><input type="range" min="60" max={dawn} step="5" bind:value={store.now} onchange={save} aria-valuetext={clock(store.now)} /></label>
  <div class="pick" role="group" aria-label="Choose a train">
    {#each trains as one}
      {@const minutes = late(one.id)}
      <button type="button" aria-pressed={store.train === one.id} onclick={() => { store.train = one.id; save(); }}>
        <strong>{one.id}</strong><span>{one.name}</span><em class:pick__late={minutes > 5}>{minutes ? `${minutes} min late` : 'on time'}</em>
      </button>
    {/each}
  </div>
</section>

<div class="below">
  <section aria-labelledby="train">
    <h2 id="train">{train.id} {train.name}</h2>
    <p class="lead">It {place(stops, store.now).text}.{#if train.late}{' '}{train.late.why}{/if}</p>
    <table class="stops">
      <thead><tr><th scope="col">Station</th><th scope="col">Plan</th><th scope="col">Expected</th><th scope="col">Wait longer</th></tr></thead>
      <tbody>
        {#each stops as stop, index}
          {@const name = stations[stop.station]!.name}
          {@const time = index === stops.length - 1 ? stop.arrive : stop.leave}
          {@const plan = index === stops.length - 1 ? stop.planArrive : stop.planLeave}
          <tr class:stops__gone={time < store.now}>
            <th scope="row">{name}</th><td>{clock(plan)}</td><td class:stops__late={time - plan > 5}>{clock(time)}</td>
            <td>{#if index < stops.length - 1 && stop.leave > store.now}
              <span class="step"><button type="button" disabled={!stop.held} aria-label={`Hold ${train.id} five minutes less in ${name}`} onclick={() => hold(train.id, stop.station, name, Math.max(0, stop.held - 5))}>−</button><output>{stop.held} min</output><button type="button" aria-label={`Hold ${train.id} five minutes more in ${name}`} onclick={() => hold(train.id, stop.station, name, stop.held + 5)}>+</button></span>
            {:else}<span class="quiet">{index === stops.length - 1 ? 'last stop' : 'gone'}</span>{/if}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </section>
  <section aria-labelledby="next">
    <h2 id="next">Next to wake</h2>
    {#if soon.length}
      <ol class="soon">{#each soon as { guest, at }}<li><time>{clock(at)}</time><span>{guest.name}<small>Train {guest.train}, off in {stations[guest.to]!.name}, {guest.drink === 'nothing' ? 'no drink' : guest.drink}</small></span></li>{/each}</ol>
    {:else}<p class="lead">Everybody is awake or off the train.</p>{/if}
    <p><a class="link" href="wake.html">All wake-ups</a></p>
    <h2 class="gap">Log</h2>
    <form class="note" onsubmit={write}><label for="note">Write in the log</label><span><input id="note" bind:value={words} maxlength="120" autocomplete="off" aria-describedby="note-error" aria-invalid={Boolean(wrong)} /><button type="submit" class="btn btn--quiet">Add</button></span><span class="field__error" id="note-error" role="alert">{wrong}</span></form>
    <ol class="soon">{#each store.log as entry}<li><time>{clock(entry.at)}</time><span>{entry.text}</span></li>{/each}</ol>
  </section>
</div>
