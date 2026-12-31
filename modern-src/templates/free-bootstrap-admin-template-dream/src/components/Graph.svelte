<script lang="ts">
  /*
   * The night as lines: time one way, the line of stations the other. On a phone the time runs
   * down the screen instead. A slope is a moving train, a flat step is a stop.
   */
  import { onMount } from 'svelte';
  import { clock, conflicts, dawn, place, run, single, stations, trains, type Conflict } from '../lib/night';
  import { store } from '../lib/store.svelte';

  let width = $state(1300);
  let ready = $state(false);
  onMount(() => (ready = true));
  const down = $derived(ready && width < 640);
  const dusk = 60;
  const far = stations.at(-1)!.km;
  const box = $derived(down ? { left: 50, top: 92, right: 46, bottom: 12, high: 860 } : { left: 116, top: 30, right: 18, bottom: 14, high: 500 });
  const along = (minute: number) => (down ? box.top + ((minute - dusk) / (dawn - dusk)) * (box.high - box.top - box.bottom) : box.left + ((minute - dusk) / (dawn - dusk)) * (width - box.left - box.right));
  const across = (km: number) => (down ? box.left + (km / far) * (width - box.left - box.right) : box.top + (km / far) * (box.high - box.top - box.bottom));
  const at = (minute: number, km: number) => (down ? `${across(km).toFixed(1)} ${along(minute).toFixed(1)}` : `${along(minute).toFixed(1)} ${across(km).toFixed(1)}`);
  const hours = Array.from({ length: 14 }, (_, index) => 60 + index * 60);
  const clashes = $derived(conflicts(store.holds));
  /* The point where the two lines cross. */
  const meet = (clash: Conflict): [number, number] => {
    const [a, b] = [clash.a, clash.b].map((id) => run(trains.find((train) => train.id === id)!, store.holds));
    let time = clash.from;
    while (time < clash.to && Math.sign(place(a!, time).km - place(b!, time).km) === Math.sign(place(a!, clash.from).km - place(b!, clash.from).km)) time += 0.5;
    const [x, y] = at(time, place(a!, time).km).split(' ').map(Number);
    return [x!, y!];
  };
  const lines = $derived(
    trains.map((train) => {
      const stops = run(train, store.holds);
      const line = (a: 'arrive' | 'planArrive', b: 'leave' | 'planLeave') => `M${stops.flatMap((stop) => [at(stop[a], stations[stop.station]!.km), at(stop[b], stations[stop.station]!.km)]).join('L')}`;
      return { train, real: line('arrive', 'leave'), plan: line('planArrive', 'planLeave'), begin: at(stops[0]!.leave, stations[train.from]!.km).split(' ').map(Number), here: at(Math.min(Math.max(store.now, stops[0]!.leave), stops.at(-1)!.arrive), place(stops, store.now).km).split(' ').map(Number), runs: store.now >= stops[0]!.leave && store.now <= stops.at(-1)!.arrive };
    }),
  );
</script>

<div class="graph" bind:clientWidth={width}>
  <svg width="100%" height={box.high} viewBox={`0 0 ${width} ${box.high}`} role="img" aria-label={`Graph of the night: ${trains.length} trains between Brackwater and Bellacqua, ${clashes.length ? `${clashes.length} conflict on a single track` : 'no conflicts'}. The trains and their times are in the list below.`}>
    {#each single as section}
      {@const a = across(stations[section]!.km)}
      {@const b = across(stations[section + 1]!.km)}
      <rect class="graph__one" x={down ? a : box.left} y={down ? box.top : a} width={down ? b - a : width - box.left - box.right} height={down ? box.high - box.top - box.bottom : b - a}></rect>
    {/each}
    {#each hours as hour}
      <path class="graph__hour" d={`M${at(hour, 0)}L${at(hour, far)}`}></path>
      {#if down}<text class="graph__time" x={box.left - 8} y={along(hour) + 4} text-anchor="end">{clock(hour)}</text>
      {:else if width > 900 || hour % 120 === 0}<text class="graph__time" x={along(hour)} y={18} text-anchor="middle">{clock(hour)}</text>{/if}
    {/each}
    {#each stations as station}
      <path class="graph__station" d={`M${at(dusk, station.km)}L${at(dawn, station.km)}`}></path>
      {#if down}<text class="graph__name" transform={`translate(${across(station.km) + 4} ${box.top - 8}) rotate(-62)`}>{station.name}</text>
      {:else}<text class="graph__name" x={box.left - 10} y={across(station.km) + 5} text-anchor="end">{station.name}</text>{/if}
    {/each}
    {#each lines.toSorted((a, b) => Number(a.train.id === store.train) - Number(b.train.id === store.train)) as line (line.train.id)}
      <g class="graph__train" class:graph__train--on={line.train.id === store.train}>
        <path class="graph__plan" d={line.plan}></path>
        <path class="graph__line" d={line.real}></path>
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <path class="graph__hit" d={line.real} onclick={() => (store.train = line.train.id)}></path>
        <text class="graph__id" x={line.begin[0]! + (down ? (line.train.from ? 6 : -4) : -8)} y={line.begin[1]! + (down ? -8 : line.train.from > line.train.to ? -8 : 18)} text-anchor={down ? (line.train.from ? 'end' : 'start') : 'end'}>{line.train.id}</text>
      </g>
    {/each}
    {#each clashes as clash}
      {@const [x, y] = meet(clash)}
      <circle class="graph__clash" cx={x} cy={y} r="19"></circle>
    {/each}
    <path class="graph__now" d={`M${at(store.now, -20)}L${at(store.now, far)}`}></path>
    {#each lines.filter((line) => line.runs) as line (line.train.id)}
      <g class="graph__coach" class:graph__coach--on={line.train.id === store.train} transform={`translate(${line.here[0]} ${line.here[1]})`}><rect x="-13" y="-7" width="26" height="14" rx="4"></rect><path d="M-8-2h4M-2-2h4M4-2h4"></path></g>
    {/each}
  </svg>
</div>
