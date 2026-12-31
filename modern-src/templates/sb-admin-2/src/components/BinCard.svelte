<!-- One product with its bin: the count can be corrected and the product put on the shopping list. -->
<script lang="ts">
  import { euro, orders, productOf } from '../lib/data';
  import { level, reorder, setStock, store } from '../lib/store.svelte';
  import Icon from './Icon.svelte';

  let { sku }: { sku: string } = $props();
  const product = $derived(productOf[sku]!);
  const state = $derived(level(sku, product.min));
  const waiting = $derived(orders.reduce((sum, order) => (['pick', 'picking'].includes(store.status[order.id]!) ? sum + (order.lines.find((line) => line.sku === sku)?.qty ?? 0) : sum), 0));
</script>

<div class="bincard">
  <p class="tag tag--big">{product.bin}</p>
  <h3>{product.name}</h3>
  <p class="text-muted">{product.group}, article {product.sku}, {euro(product.price)}</p>
  <div class="counter">
    <button type="button" aria-label="One less" onclick={() => setStock(sku, store.stock[sku]! - 1)}><Icon name="minus" /></button>
    <label><span class="sr-only">Pieces of {product.name} on the shelf</span><input type="number" min="0" max="999" value={store.stock[sku]} onchange={(event) => setStock(sku, Number(event.currentTarget.value))} /></label>
    <button type="button" aria-label="One more" onclick={() => setStock(sku, store.stock[sku]! + 1)}><Icon name="plus" /></button>
  </div>
  <dl class="facts">
    <div><dt>Minimum</dt><dd>{product.min}</dd></div>
    <div><dt>Fits in the bin</dt><dd>{product.max}</dd></div>
    <div><dt>Waiting in orders</dt><dd>{waiting}</dd></div>
  </dl>
  {#if state !== 'fine'}<p class="warnline" data-level={state}><Icon name="alert" size={18} />{state === 'out' ? 'The bin is empty.' : 'Below the minimum.'}</p>{/if}
  {#if store.ordered.includes(sku)}
    <p class="font-semibold">On the shopping list.</p>
  {:else}
    <button type="button" class="btn" data-quiet={state === 'fine' ? '' : undefined} onclick={() => reorder(sku, product.name)}>Put on the shopping list</button>
  {/if}
</div>
