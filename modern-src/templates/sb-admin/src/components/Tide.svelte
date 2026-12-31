<script lang="ts">
  /* Two days of water. The part that is too low for the chosen boat in its berth is marked. */
  import { berths, clock, day, metres, span, tide, turns, under, type Boat } from '../lib/harbour';
  import { save, store } from '../lib/store.svelte';

  let { boat }: { boat?: Boat } = $props();
  let width = $state(900);
  const high = 150;
  const x = (hour: number) => (hour / span) * width;
  const y = (height: number) => high - 18 - (height / 4.8) * (high - 44);
  const steps = Array.from({ length: 193 }, (_, index) => index / 4);
  const line = $derived(steps.map((hour) => `${x(hour).toFixed(1)} ${y(tide(hour)).toFixed(1)}`).join('L'));
  const berth = $derived(boat ? berths.find((one) => one.id === store.where[boat.id]) : undefined);
  const dry = $derived.by(() => {
    if (!boat || !berth) return [];
    const parts: [number, number][] = [];
    for (const hour of steps) {
      if (under(boat, berth, hour) >= 0) continue;
      const last = parts.at(-1);
      if (last && hour - last[1] < 0.3) last[1] = hour;
      else parts.push([hour, hour]);
    }
    return parts.filter(([from, to]) => to > from);
  });
</script>

<div class="tide">
  <p class="tide__now"><strong>{metres(tide(store.hour))}</strong> of tide at {clock(store.hour)} {day(store.hour)}, {tide(store.hour + 0.2) > tide(store.hour) ? 'rising' : 'falling'}</p>
  <div class="tide__draw" bind:clientWidth={width}>
    <svg width="100%" height={high} viewBox={`0 0 ${width} ${high}`} role="img" aria-label={`Tide for two days. ${turns.map((turn) => `${turn.high ? 'High' : 'Low'} water ${clock(turn.hour)} ${day(turn.hour)}, ${metres(turn.height)}`).join('. ')}.`}>
      <path class="tide__water" d={`M0 ${high}L${line}L${width} ${high}Z`}></path>
      {#each dry as [from, to]}<rect class="tide__dry" x={x(from)} y="0" width={x(to) - x(from)} height={high}></rect>{/each}
      <path class="tide__line" d={`M${line}`}></path><path class="tide__day" d={`M${x(24)} 0V${high}`}></path>
      {#each turns as turn, index}{#if width > 620 || index % 2 === 0}<text class="tide__turn" x={Math.min(width - 30, Math.max(30, x(turn.hour)))} y={turn.high ? y(turn.height) - 8 : y(turn.height) - 10} text-anchor="middle">{clock(turn.hour)}</text>{/if}{/each}
      <path class="tide__mark" d={`M${x(store.hour)} 0V${high}`}></path><circle class="tide__dot" cx={x(store.hour)} cy={y(tide(store.hour))} r="7"></circle>
    </svg>
    <input type="range" min="0" max={span} step="0.25" bind:value={store.hour} onchange={save} aria-label="Time" aria-valuetext={`${clock(store.hour)} ${day(store.hour)}, ${metres(tide(store.hour))}`} />
  </div>
</div>
