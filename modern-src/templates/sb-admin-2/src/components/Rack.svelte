<!-- The racking seen from the front: six bays, four levels, two bins on a level. A box shows how full a bin is. -->
<script lang="ts">
  import { bays, levels, products } from '../lib/data';
  import { level, store } from '../lib/store.svelte';

  let { selected = $bindable(), onpick }: { selected?: string; onpick?: (sku: string) => void } = $props();
  const byBin = Object.fromEntries(products.map((product) => [product.bin, product]));
  const columns = bays.flatMap((bay) => [1, 2].map((slot) => `${bay.letter}|${slot}`));
  const at = (row: number, column: number) => {
    const [letter, slot] = columns[column]!.split('|');
    return byBin[`${letter}-${levels[row]}-${slot}`]!;
  };
  let place = $state([0, 0]);
  let root: HTMLDivElement;

  const words = { out: 'empty', low: 'running low', fine: 'enough' };
  const choose = (sku: string, row: number, column: number) => {
    place = [row, column];
    selected = sku;
    onpick?.(sku);
  };
  const move = (event: KeyboardEvent) => {
    const step = ({ ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] } as Record<string, number[]>)[event.key];
    if (!step) return;
    event.preventDefault();
    place = [Math.min(3, Math.max(0, place[0]! + step[0]!)), Math.min(11, Math.max(0, place[1]! + step[1]!))];
    root.querySelector<HTMLButtonElement>(`[data-place="${place.join('-')}"]`)?.focus();
  };
</script>

<div class="rack" role="group" aria-label="Shelves, arrow keys move between the bins" bind:this={root}>
  <div class="rack__heads" aria-hidden="true">{#each bays as bay}<p><b>{bay.letter}</b><span>{bay.group}</span></p>{/each}</div>
  <div class="rack__frame">
    {#each levels as number, row}
      <div class="rack__level">
        {#each bays as bay, index}
          <div class="rack__bay">
            {#each [0, 1] as slot}
              {@const column = index * 2 + slot}
              {@const product = at(row, column)}
              {@const state = level(product.sku, product.min)}
              <button
                type="button"
                class="bin"
                data-level={state}
                data-place="{row}-{column}"
                aria-pressed={selected === product.sku}
                tabindex={place[0] === row && place[1] === column ? 0 : -1}
                style="--fill:{Math.min(100, Math.round((store.stock[product.sku]! / product.max) * 100))}%"
                onkeydown={move}
                onclick={() => choose(product.sku, row, column)}
              >
                <span class="bin__box"></span>
                <span class="bin__count">{store.stock[product.sku]}</span>
                <span class="sr-only"> pieces of {product.name}, bin {product.bin}, {words[state]}</span>
              </button>
            {/each}
          </div>
        {/each}
      </div>
    {/each}
  </div>
  <ul class="legend">
    <li><i data-level="fine"></i>Enough</li>
    <li><i data-level="low"></i>Below the minimum</li>
    <li><i data-level="out"></i>Empty</li>
  </ul>
</div>
