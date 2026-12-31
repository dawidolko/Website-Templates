<script lang="ts">
  /*
   * The harbour as on a sea chart: land yellow, ground that dries green, shallow water blue, deep
   * water white. Boats are drawn to scale; the list beside the chart does the same without a mouse.
   */
  import { against, berths, hull, scale, spare, tide, under, walks, type Boat } from '../lib/harbour';
  import { all, store } from '../lib/store.svelte';

  let { onberth, free }: { onberth: (id: string) => void; free: boolean } = $props();
  let width = $state(1000);
  const near = $derived(width < 560);
  const boats = $derived(all());
  const boat = $derived(boats.find((one) => one.id === store.chosen));
  const taken = $derived(new Map(Object.entries(store.where).map(([id, berth]) => [berth, id])));
  const soundings: [number, number, number][] = [[60, 330, 1.2], [92, 430, 2.4], [60, 540, 3.1], [150, 560, 3.8], [250, 520, 2.9], [350, 590, 4.6], [470, 640, 5.2], [540, 600, 5.8], [610, 640, 6.4], [345, 455, 2.6], [553, 520, 3.9], [765, 560, 3.2], [700, 620, 4.1], [345, 250, 0.8], [553, 260, 1.1], [150, 380, 1.6], [806, 480, 1.3], [-60, 480, 3.4], [-150, 420, 2.7], [-110, 540, 4.4], [1010, 690, 1.8], [430, 685, 7.2], [560, 700, 8.1]];
  const bad = (one: Boat, id: string) => !one.dries && under(one, berths.find((berth) => berth.id === id)!, store.hour) < spare;
  const flood = $derived(Math.max(0, Math.min(1, tide(store.hour) / 4.4)));
</script>

<div class="chart" class:chart--near={near} bind:clientWidth={width}>
  <svg viewBox={near ? "168 128 616 470" : "0 0 960 740"} role="img" aria-label="Chart of the harbour with three pontoons and the boats in their berths, drawn to scale. The same is in the lists beside it.">
    <rect class="sea" x="-700" y="-300" width="2400" height="1400"></rect>
    <path class="mid" d="M-700 300C-400 260 -120 240 0 330C70 470 150 520 270 500C380 545 500 560 600 520C700 540 770 590 860 640C960 760 1300 780 1700 860V-300H-700Z"></path>
    <path class="low" d="M-700 250C-400 200 -120 200 0 262C90 290 150 250 230 272C330 300 420 270 520 292C640 316 740 320 780 420C810 500 850 560 900 600C1020 700 1300 700 1700 780V-300H-700Z"></path>
    <path class="dry" d="M-700 226C-400 170 -120 180 0 236C70 250 120 200 210 196C330 190 430 196 560 206C690 214 790 262 812 370C826 450 880 520 930 560C1060 640 1300 640 1700 720V-300H-700Z" style={`opacity:${1 - flood * 0.75}`}></path>
    <path class="land" d="M-700 200C-400 140 -120 160 0 210C60 222 96 168 176 152C290 130 420 140 560 150C700 160 812 214 838 330C850 420 896 480 960 520C1090 590 1300 590 1700 670V-300H-700Z"></path>
    <path class="wall" d="M-700 520C-400 560 -160 580 0 628C120 660 260 690 392 664"></path><path class="wall" d="M1020 560C960 690 780 730 668 690"></path>
    <circle class="light" cx="392" cy="664" r="7"></circle><circle class="light" cx="668" cy="690" r="7"></circle>
    <path class="glow" d="M392 664L352 712L412 726Z"></path><path class="glow" d="M668 690L640 738L712 736Z"></path>
    <g class="roads"><path d="M-700 60C-400 20 -190 124 -10 92C180 60 420 78 620 66C780 58 900 150 990 300C1060 420 1300 460 1700 500"></path></g>
    <g class="house"><path d="M96 96h46v28H96zM156 100h30v26h-30zM330 92h52v24h-52zM398 96h28v22h-28zM500 98h40v26h-40zM742 142l34 22-15 24-34-22zM860 250l24 34-28 18-24-34zM636 92h60v30h-60z"></path></g>
    <text class="place" x="654" y="84">Harbour office</text><text class="place" x="96" y="88">Boat sheds</text><text class="place" x="330" y="84">Ice house</text>
    <text class="water" x="66" y="486">Inner Pool</text><text class="water" x="470" y="672">The Gut</text>
    {#each soundings as [x, y, depth]}<text class="sound" {x} {y}>{Math.floor(depth)}<tspan dy="5" class="sound__small">{Math.round((depth % 1) * 10)}</tspan></text>{/each}
    {#each walks as walk}
      <path class="walk" d={`M${walk.x} ${walk.top}V${walk.end}`}></path><text class="walk__name" x={walk.x} y={walk.end + 26}>{walk.name}</text>
    {/each}
    {#each berths as berth (berth.id)}
      {@const id = taken.get(berth.id)}
      {@const here = boats.find((one) => one.id === id)}
      {@const why = boat && !here ? against(boat, berth, store.hour) : 'taken'}
      {@const long = berth.long * scale}
      <g transform={`translate(${berth.x + berth.side * 7} ${berth.y}) scale(${berth.side} 1)`}>
        <path class="finger" d={`M0 ${-berth.wide * scale * 0.5 - 6}H${long * 0.7}`}></path>
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        {#if here}<g class="boat" class:boat--on={here.id === store.chosen} class:boat--bad={bad(here, berth.id)} onclick={() => (store.chosen = here.id)}><path d={hull(here)}></path>{#if here.kind === 'sail'}<path class="boat__mast" d={`M${here.long * scale * 0.12} 0H${here.long * scale * 0.92}`}></path>{:else}<path class="boat__cabin" d={`M${here.long * scale * 0.3} ${-here.wide * scale * 0.26}h${here.long * scale * 0.28}v${here.wide * scale * 0.52}h${-here.long * scale * 0.28}z`}></path>{/if}</g>
        {:else if free && !why}<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions --><rect class="aim" x="4" y={-berth.wide * scale * 0.5} width={long - 4} height={berth.wide * scale} onclick={() => onberth(berth.id)}></rect>{/if}
      </g>
      {#if !here}<text class="berth" class:berth--aim={free && !why} x={berth.x + berth.side * 34} y={berth.y + 5}>{berth.id}</text>{/if}
    {/each}
    <g class="rose" transform="translate(40 74)"><path d="M0-34L7 0L0 8L-7 0Z"></path><text y="-40">N</text></g>
    <g class="bar" transform="translate(760 40)"><path d={`M0 0H${10 * scale}`}></path><path d={`M${10 * scale} 0H${20 * scale}`}></path><text y="-10">0</text><text x={20 * scale} y="-10" text-anchor="end">20 m</text></g>
  </svg>
</div>
