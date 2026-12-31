<script lang="ts">
  /* Money and nights: what is still to be paid, and the sample year month by month. */
  import { onMount } from 'svelte';
  import { metres, money, months, price } from '../lib/harbour';
  import { all, change, load, store } from '../lib/store.svelte';

  onMount(load);
  const guests = $derived(all().filter((boat) => !boat.season && store.where[boat.id]));
  const open = $derived(guests.filter((boat) => !store.paid.includes(boat.id)));
  const sum = $derived(open.reduce((total, boat) => total + price(boat), 0));
  let month = $state(7);
  const most = Math.max(...months.map((one) => one.visitors));
  const pay = (id: string, name: string, value: number) => change(`${name} has paid ${money(value)}.`, () => { store.paid.push(id); });
</script>

<h1>Dues</h1>
<div class="dues">
  <section aria-labelledby="open">
    <h2 id="open">{open.length ? `${money(sum)} still to come` : 'Everybody has paid'}</h2>
    <table class="bill"><thead><tr><th scope="col">Boat</th><th scope="col">Berth</th><th scope="col">Sum</th><th scope="col">Paid</th></tr></thead>
      <tbody>{#each guests as boat (boat.id)}<tr><th scope="row">{boat.name}<small>{metres(boat.long)}, {boat.nights} {boat.nights === 1 ? 'night' : 'nights'}</small></th><td>{store.where[boat.id]}</td><td>{money(price(boat))}</td><td>{#if store.paid.includes(boat.id)}<span class="paid">paid</span>{:else}<button type="button" class="btn btn--quiet" aria-label={`Take ${money(price(boat))} from ${boat.name}`} onclick={() => pay(boat.id, boat.name, price(boat))}>Take</button>{/if}</td></tr>{/each}</tbody></table>
  </section>
  <section aria-labelledby="year">
    <h2 id="year">Guest boats last year</h2>
    <p aria-live="polite">{months[month]!.name}: {months[month]!.visitors} boats, {months[month]!.water} m³ of water from the taps.</p>
    <div class="year" role="group" aria-label="Months">{#each months as one, index}<button type="button" aria-pressed={month === index} onclick={() => (month = index)}><em><b>{one.visitors}</b><i style={`height:${(one.visitors / most) * 100}%`}></i></em><span class="sr-only">boats in</span> <span>{one.name}</span></button>{/each}</div>
  </section>
</div>
