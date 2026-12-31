<!-- Columns over time with a mark for the period before. The line above the chart reads the chosen column. -->
<script lang="ts">
  import { euro } from '../lib/data';

  export interface Bar { label: string; long: string; value: number; before: number; orders: number }
  let { bars, name }: { bars: Bar[]; name: string } = $props();
  let active = $state(-1);
  let table = $state(false);
  const top = $derived.by(() => {
    const most = Math.max(...bars.map((bar) => Math.max(bar.value, bar.before)), 1);
    const step = 10 ** Math.floor(Math.log10(most));
    return [1, 1.5, 2, 3, 4, 5, 7.5, 10].map((part) => part * step).find((value) => value >= most)!;
  });
  const every = $derived(Math.ceil(bars.length / 8));
  const shown = $derived(bars[active]);
  const move = (event: KeyboardEvent) => {
    const step = ({ ArrowLeft: -1, ArrowRight: 1, Home: -999, End: 999 } as Record<string, number>)[event.key];
    if (!step) return;
    event.preventDefault();
    active = Math.min(bars.length - 1, Math.max(0, (active < 0 ? (step < 0 ? bars.length : -1) : active) + step));
  };
</script>

<div class="bars">
  <div class="bars__top">
    <p class="bars__read" aria-live="polite">
      {#if shown}<b>{euro(shown.value)}</b> {shown.long}, {shown.orders} orders. Before: {euro(shown.before)}{:else}<span class="text-muted">Point at a column or use the arrow keys.</span>{/if}
    </p>
    <button type="button" class="textbtn" aria-pressed={table} onclick={() => (table = !table)}>{table ? 'Show the chart' : 'Show as a table'}</button>
  </div>
  {#if table}
    <div class="scroller" tabindex="0" role="region" aria-label="{name}, table">
      <table class="table"><thead><tr><th scope="col">Period</th><th scope="col" class="num">Sales</th><th scope="col" class="num">Before</th><th scope="col" class="num">Orders</th></tr></thead>
        <tbody>{#each bars as bar}<tr><th scope="row">{bar.long}</th><td class="num">{euro(bar.value)}</td><td class="num">{euro(bar.before)}</td><td class="num">{bar.orders}</td></tr>{/each}</tbody></table>
    </div>
  {:else}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
    <div class="bars__plot" tabindex="0" role="group" aria-label="{name}, column chart with {bars.length} columns. Arrow keys read them." onkeydown={move} onpointerleave={() => (active = -1)}>
      <div class="bars__grid" aria-hidden="true">{#each [1, 0.5, 0] as part}<span style="bottom:{part * 100}%">{euro(top * part)}</span>{/each}</div>
      <div class="bars__cols" aria-hidden="true">
        {#each bars as bar, index}
          <div class="bars__col" data-active={active === index ? '' : undefined} onpointerenter={() => (active = index)} onpointerdown={() => (active = index)}>
            <i style="height:{(bar.value / top) * 100}%"></i><s style="bottom:{(bar.before / top) * 100}%"></s>
            {#if index % every === 0}<span data-minor={index % (every * 2) ? '' : undefined}>{bar.label}</span>{/if}
          </div>
        {/each}
      </div>
    </div>
    <ul class="legend"><li><i class="legend__now"></i>This period</li><li><i class="legend__before"></i>The period before</li></ul>
  {/if}
</div>
