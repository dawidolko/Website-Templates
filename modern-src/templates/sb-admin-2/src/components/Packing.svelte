<!-- The packing bench: four lanes. Parcels move by dragging, with the buttons or with Alt and the arrow keys. -->
<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { TODAY, addDays, count, customerOf, day, orders, pieces, productOf, stepOf, type Order, type Status } from '../lib/data';
  import { load, setStatus, store } from '../lib/store.svelte';
  import Icon from './Icon.svelte';
  import OrderSheet from './OrderSheet.svelte';

  onMount(load);
  const lanes: { id: Status; hint: string }[] = [
    { id: 'pick', hint: 'Take a slip and a basket' },
    { id: 'picking', hint: 'Walk the shelves A to F' },
    { id: 'packed', hint: 'Label on the long side' },
    { id: 'sent', hint: 'Handed over this week' },
  ];
  const recent = orders.filter((order) => order.date >= addDays(TODAY, -3)).sort((a, b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id));
  let open = $state('');
  let held = $state('');
  let over = $state('');
  const lane = (id: Status) => recent.filter((order) => store.status[order.id] === id);
  const move = async (order: Order, step: number) => {
    const index = lanes.findIndex((entry) => entry.id === store.status[order.id]) + step;
    const to = lanes[index];
    if (!to) return;
    setStatus([order.id], to.id, `Order ${order.id}: ${stepOf[to.id].label.toLowerCase()}.`);
    await tick();
    document.querySelector<HTMLButtonElement>(`[data-slip="${order.id}"] .slip__open`)?.focus();
  };
  const drop = (to: Status) => {
    if (held && store.status[held] !== to) setStatus([held], to, `Order ${held}: ${stepOf[to].label.toLowerCase()}.`);
    held = over = '';
  };
  const bins = (order: Order) => order.lines.map((line) => productOf[line.sku]!.bin).sort();
</script>

<div class="lead"><h1>Packing</h1><p>Drag a slip to the next lane, use its arrows, or press Alt with the left or right key.</p></div>
<div class="lanes">
  {#each lanes as { id, hint }, index}
    <section class="lane" aria-labelledby="lane-{id}" data-over={over === id ? '' : undefined} ondragover={(event) => { event.preventDefault(); over = id; }} ondragleave={() => (over = '')} ondrop={() => drop(id)} role="group">
      <header><h2 id="lane-{id}">{stepOf[id].label}</h2><b>{lane(id).length}</b><p>{hint}</p></header>
      <ul>
        {#each lane(id) as order (order.id)}
          <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
          <li class="slip" draggable="true" data-slip={order.id} data-held={held === order.id ? '' : undefined} ondragstart={(event) => { held = order.id; event.dataTransfer?.setData('text/plain', order.id); }} ondragend={() => (held = over = '')}
            onkeydown={(event) => { if (event.altKey && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); move(order, event.key === 'ArrowLeft' ? -1 : 1); } }}>
            <button type="button" class="slip__open" onclick={() => (open = order.id)}><b>{order.id}</b>{#if order.due <= TODAY && index < 3}<em>today</em>{:else if index < 3}<small>{day(order.due, { weekday: 'long' })}</small>{/if}<span>{customerOf[order.customer]!.name}</span></button>
            <p class="slip__bins">{#each bins(order) as bin}<span class="tag">{bin}</span>{/each}</p>
            <div class="slip__move"><span>{count(pieces(order), 'piece')}</span>
              {#if index > 0}<button type="button" class="iconbtn" aria-label="Order {order.id} back to {stepOf[lanes[index - 1]!.id].label.toLowerCase()}" onclick={() => move(order, -1)}><Icon name="left" /></button>{/if}
              {#if index < 3}<button type="button" class="iconbtn" aria-label="Order {order.id} on to {stepOf[lanes[index + 1]!.id].label.toLowerCase()}" onclick={() => move(order, 1)}><Icon name="right" /></button>{/if}
            </div>
          </li>
        {:else}<li class="empty">No slips here.</li>{/each}
      </ul>
    </section>
  {/each}
</div>
<OrderSheet bind:id={open} />
