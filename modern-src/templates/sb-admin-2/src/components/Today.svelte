<!-- The first page: what needs hands now, the shelves, what runs low and how the week goes. -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { TODAY, addDays, count, customerOf, day, orders, pieces, products } from '../lib/data';
  import { level, load, reorder, setStatus, store } from '../lib/store.svelte';
  import Bars from './Bars.svelte';
  import BinCard from './BinCard.svelte';
  import Icon from './Icon.svelte';
  import OrderSheet from './OrderSheet.svelte';
  import Rack from './Rack.svelte';
  import State from './State.svelte';

  onMount(load);
  let open = $state('');
  let bin = $state(products.find((product) => product.stock === 0)?.sku ?? products[0]!.sku);

  const waiting = $derived(orders.filter((order) => ['pick', 'picking'].includes(store.status[order.id]!)).sort((a, b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id)));
  const urgent = $derived(waiting.filter((order) => order.due <= TODAY));
  const packed = $derived(orders.filter((order) => store.status[order.id] === 'packed').length);
  const low = $derived(products.filter((product) => level(product.sku, product.min) !== 'fine').sort((a, b) => store.stock[a.sku]! / a.min - store.stock[b.sku]! / b.min));
  const total = (from: string) => orders.filter((order) => order.date === from && order.status !== 'returned');
  const week = Array.from({ length: 12 }, (_, index) => addDays(TODAY, index - 13)).concat(addDays(TODAY, -1), TODAY).filter((date) => new Date(`${date}T12:00:00Z`).getUTCDay() !== 0)
    .map((date) => ({ label: day(date, { weekday: 'short', day: 'numeric' }), long: day(date, { weekday: 'long', day: 'numeric', month: 'long' }), value: total(date).reduce((sum, order) => sum + order.total, 0), before: total(addDays(date, -14)).reduce((sum, order) => sum + order.total, 0), orders: total(date).length }));
  const start = (id: string) => (store.status[id] === 'pick' ? setStatus([id], 'picking', `Order ${id}: picking.`) : setStatus([id], 'packed', `Order ${id}: packed.`));
</script>

<div class="lead">
  <h1>{day(TODAY, { weekday: 'long', day: 'numeric', month: 'long' })}</h1>
  <p>{#if waiting.length}<a href="packing.html">{count(waiting.length, 'order')}</a> {waiting.length === 1 ? 'waits' : 'wait'} for hands, {urgent.length || 'none'} must leave today.{:else}Every order is packed.{/if} {#if packed}{count(packed, 'parcel')} {packed === 1 ? 'is' : 'are'} ready for the courier at 16:00.{/if}</p>
</div>

<div class="split">
  <section class="pane" aria-labelledby="queue">
    <div class="pane__top"><h2 id="queue">Pack next</h2><a class="link" href="orders.html">All orders</a></div>
    <ol class="queue">
      {#each waiting.slice(0, 7) as order (order.id)}
        <li>
          <button type="button" class="queue__open" onclick={() => (open = order.id)}><b>{order.id}</b><span>{customerOf[order.customer]!.name}</span><small>{count(pieces(order), 'piece')}, {order.due <= TODAY ? 'leaves today' : `leaves ${day(order.due, { weekday: 'long' })}`}</small></button>
          <State status={store.status[order.id]!} />
          <button type="button" class="btn btn--small" data-quiet={order.due <= TODAY ? undefined : ''} onclick={() => start(order.id)}>{store.status[order.id] === 'pick' ? 'Start' : 'Packed'}<span class="sr-only"> order {order.id}</span></button>
        </li>
      {:else}
        <li class="empty">Nothing waits. Put the kettle on.</li>
      {/each}
    </ol>
  </section>
  <section class="pane" aria-labelledby="week">
    <div class="pane__top"><h2 id="week">Sales, last two weeks</h2><a class="link" href="reports.html">Reports</a></div>
    <Bars bars={week} name="Sales, last two weeks" />
  </section>
</div>

<section class="pane" aria-labelledby="shelves">
  <div class="pane__top"><h2 id="shelves">The shelves</h2><a class="link" href="stock.html">All products</a></div>
  <div class="shelf"><Rack bind:selected={bin} /><BinCard sku={bin} /></div>
</section>

<section class="pane" aria-labelledby="low">
  <div class="pane__top"><h2 id="low">Running low</h2><p class="text-muted">{count(low.length, 'product')} below the minimum</p></div>
  <ul class="lowlist">
    {#each low as product (product.sku)}
      <li>
        <span class="tag">{product.bin}</span>
        <span><b>{product.name}</b><small>{store.stock[product.sku] === 0 ? 'none left' : `${store.stock[product.sku]} left`}, minimum {product.min}</small></span>
        {#if store.ordered.includes(product.sku)}<span class="state" data-state="sent"><Icon name="check" size={16} />On the list</span>{:else}<button type="button" class="btn btn--small" data-quiet onclick={() => reorder(product.sku, product.name)}>Order more<span class="sr-only"> of {product.name}</span></button>{/if}
      </li>
    {/each}
  </ul>
</section>
<OrderSheet bind:id={open} />
