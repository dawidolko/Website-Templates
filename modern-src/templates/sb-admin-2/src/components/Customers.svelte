<!-- Customers: a list on the left and the chosen customer with their orders on the right. -->
<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { count, customers, day, euro, orders, products } from '../lib/data';
  import { load, store } from '../lib/store.svelte';
  import Icon from './Icon.svelte';
  import OrderSheet from './OrderSheet.svelte';
  import State from './State.svelte';

  const bought = Object.fromEntries(customers.map((customer) => [customer.id, orders.filter((order) => order.customer === customer.id)]));
  const spent = (id: string) => bought[id]!.reduce((sum, order) => sum + order.total, 0);
  let words = $state('');
  let id = $state(customers[0]!.id);
  let open = $state('');
  let title: HTMLHeadingElement;

  onMount(() => {
    load();
    const wanted = new URLSearchParams(location.search).get('open') ?? '';
    if (bought[wanted]) id = wanted;
  });

  const list = $derived(customers.filter((customer) => `${customer.name} ${customer.town} ${customer.email}`.toLowerCase().includes(words.trim().toLowerCase())).sort((a, b) => spent(b.id) - spent(a.id)));
  const person = $derived(customers.find((customer) => customer.id === id)!);
  const favourites = $derived.by(() => {
    const tally: Record<string, number> = {};
    for (const order of bought[id]!) for (const line of order.lines) tally[line.sku] = (tally[line.sku] ?? 0) + line.qty;
    return products.filter((product) => tally[product.sku]).map((product) => ({ product, qty: tally[product.sku]! })).sort((a, b) => b.qty - a.qty).slice(0, 5);
  });
  const choose = async (value: string) => { id = value; await tick(); if (matchMedia('(max-width: 63.99rem)').matches) { title.focus(); title.scrollIntoView({ block: 'start' }); } };
</script>

<div class="lead"><h1>Customers</h1></div>
<div class="people">
  <div class="people__list">
    <label class="filters__search"><span class="sr-only">Name, town or email</span><Icon name="search" /><input type="search" placeholder="Name, town or email" bind:value={words} /></label>
    <ul>
      {#each list as customer (customer.id)}
        <li><button type="button" aria-pressed={customer.id === id} onclick={() => choose(customer.id)}><b>{customer.name}</b><span>{customer.town}, {count(bought[customer.id]!.length, 'order')}</span><em>{euro(spent(customer.id))}</em></button></li>
      {:else}<li class="empty">Nobody with that name.</li>{/each}
    </ul>
  </div>
  <section class="people__one" aria-labelledby="person">
    <h2 id="person" tabindex="-1" bind:this={title}>{person.name}</h2>
    <p class="text-muted">{person.town}, {person.email}, customer since {person.since}</p>
    {#if person.note}<p class="note">{person.note}</p>{/if}
    <dl class="facts">
      <div><dt>Orders in half a year</dt><dd>{bought[id]!.length}</dd></div>
      <div><dt>Together</dt><dd>{euro(spent(id))}</dd></div>
      <div><dt>Usual order</dt><dd>{euro(bought[id]!.length ? spent(id) / bought[id]!.length : 0)}</dd></div>
    </dl>
    <h3>Buys most</h3>
    <ul class="ranks">{#each favourites as { product, qty }}<li><span>{product.name}</span><i style="--fill:{(qty / favourites[0]!.qty) * 100}%"></i><b>{qty}</b></li>{/each}</ul>
    <h3>Orders</h3>
    <table class="table"><thead><tr><th scope="col">Order</th><th scope="col">Day</th><th scope="col">State</th><th scope="col" class="num">Total</th></tr></thead>
      <tbody>{#each bought[id]!.slice(0, 8) as order (order.id)}<tr><th scope="row"><button type="button" class="link" onclick={() => (open = order.id)}>{order.id}</button></th><td>{day(order.date)}</td><td><State status={store.status[order.id]!} /></td><td class="num">{euro(order.total)}</td></tr>{/each}</tbody></table>
  </section>
</div>
<OrderSheet bind:id={open} />
