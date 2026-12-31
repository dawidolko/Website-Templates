<!-- All products: the rack as a map, a list that can be edited in place, filters by bay and level. -->
<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { bays, count, euro, products } from '../lib/data';
  import { level, load, setStock, store } from '../lib/store.svelte';
  import BinCard from './BinCard.svelte';
  import Icon from './Icon.svelte';
  import Rack from './Rack.svelte';

  let bin = $state('TY01');
  let group = $state('all');
  let only = $state('all');
  let words = $state('');
  let sort = $state<{ by: 'bin' | 'name' | 'stock' | 'worth'; down: boolean }>({ by: 'bin', down: false });

  onMount(async () => {
    load();
    const wanted = products.find((product) => product.sku === new URLSearchParams(location.search).get('open'));
    if (wanted) bin = wanted.sku;
    await tick();
  });

  const worth = (sku: string, price: number) => store.stock[sku]! * price;
  const rows = $derived(
    products
      .filter((product) => (group === 'all' || product.group === group) && (only === 'all' || level(product.sku, product.min) !== 'fine') && `${product.name} ${product.sku} ${product.bin}`.toLowerCase().includes(words.trim().toLowerCase()))
      .sort((a, b) => {
        const by = sort.by === 'stock' ? store.stock[a.sku]! - store.stock[b.sku]! : sort.by === 'worth' ? worth(a.sku, a.price) - worth(b.sku, b.price) : a[sort.by].localeCompare(b[sort.by]);
        return by * (sort.down ? -1 : 1);
      }),
  );
  const order = (by: typeof sort.by) => (sort = { by, down: sort.by === by ? !sort.down : false });
  const direction = (by: string) => (sort.by === by ? (sort.down ? 'descending' : 'ascending') : 'none');
  const total = $derived(rows.reduce((sum, product) => sum + worth(product.sku, product.price), 0));
</script>

<div class="lead"><h1>Stock</h1><p>Six bays, forty-eight bins. Choose one to correct the count.</p></div>
<section class="pane" aria-labelledby="rack"><h2 id="rack" class="sr-only">The rack</h2><div class="shelf"><Rack bind:selected={bin} /><BinCard sku={bin} /></div></section>

<section class="pane" aria-labelledby="products">
  <div class="pane__top"><h2 id="products">Products</h2><p class="text-muted" role="status">{count(rows.length, 'product')}, {euro(total)} on the shelves</p></div>
  <div class="filters">
    <label class="filters__search"><span class="sr-only">Name, article or bin</span><Icon name="search" /><input type="search" placeholder="Name, article or bin" bind:value={words} /></label>
    <label class="pick"><span>Bay</span><select bind:value={group}><option value="all">all</option>{#each bays as bay}<option value={bay.group}>{bay.letter}, {bay.group.toLowerCase()}</option>{/each}</select></label>
    <label class="tick"><input type="checkbox" checked={only === 'low'} onchange={(event) => (only = event.currentTarget.checked ? 'low' : 'all')} />Below the minimum only</label>
  </div>
  {#if rows.length}
    <table class="table table--stock">
      <caption class="sr-only">Products with their bins and counts</caption>
      <thead><tr>
        {#each [['bin', 'Bin', ''], ['name', 'Product', ''], ['stock', 'On the shelf', ''], ['worth', 'Worth', 'num']] as const as [by, label, side]}<th scope="col" class={side} aria-sort={direction(by)}><button type="button" class="sort" onclick={() => order(by)}>{label}<Icon name={sort.by === by && sort.down ? 'down' : 'up'} size={14} /></button></th>{/each}
      </tr></thead>
      <tbody>
        {#each rows as product (product.sku)}
          {@const state = level(product.sku, product.min)}
          <tr>
            <td class="cell-bin"><button type="button" class="tag" onclick={() => { bin = product.sku; document.querySelector('.shelf')?.scrollIntoView({ block: 'center' }); }}><span class="sr-only">Show bin </span>{product.bin}</button></td>
            <th scope="row" class="cell-who">{product.name}<small>{product.sku}, {euro(product.price)} each</small></th>
            <td class="cell-stock"><div class="meter" data-level={state}><input type="number" min="0" max="999" aria-label="Pieces of {product.name}" value={store.stock[product.sku]} onchange={(event) => setStock(product.sku, Number(event.currentTarget.value))} /><i style="--fill:{Math.min(100, (store.stock[product.sku]! / product.max) * 100)}%;--min:{(product.min / product.max) * 100}%"></i><span>{state === 'out' ? 'empty' : state === 'low' ? 'low' : ''}</span></div></td>
            <td class="num">{euro(worth(product.sku, product.price))}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  {:else}<div class="empty"><p><b>No product fits.</b> Try another word or another bay.</p></div>{/if}
</section>
