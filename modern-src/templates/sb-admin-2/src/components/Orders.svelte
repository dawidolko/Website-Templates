<!-- The list of orders: tabs by state, search, filters, sorting, pages, work on many rows and export. -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { TODAY, addDays, count, customerOf, day, euro, orderOf, orders, pieces, stepOf, steps, type Order, type Status } from '../lib/data';
  import { load, say, setStatus, store } from '../lib/store.svelte';
  import Icon from './Icon.svelte';
  import OrderSheet from './OrderSheet.svelte';
  import State from './State.svelte';

  let open = $state('');
  let status = $state<Status | 'all'>('all');
  let words = $state('');
  let channel = $state('all');
  let period = $state('30');
  let sort = $state<{ by: 'id' | 'customer' | 'due' | 'total'; down: boolean }>({ by: 'id', down: true });
  let page = $state(1);
  let chosen = $state<string[]>([]);
  const size = 12;

  onMount(() => {
    load();
    const query = new URLSearchParams(location.search);
    const id = query.get('open') ?? '';
    if (orderOf[id]) open = id;
    const wanted = query.get('state') as Status;
    if (stepOf[wanted]) status = wanted;
  });

  const base = $derived.by(() => {
    const from = period === 'all' ? '' : addDays(TODAY, -Number(period));
    const text = words.trim().toLowerCase();
    return orders.filter((order) => order.date >= from && (channel === 'all' || order.channel === channel) && (!text || `${order.id} ${customerOf[order.customer]!.name}`.toLowerCase().includes(text)));
  });
  const tally = $derived(Object.fromEntries(steps.map((step) => [step.id, base.filter((order) => store.status[order.id] === step.id).length])) as Record<Status, number>);
  const value = (order: Order) => (sort.by === 'customer' ? customerOf[order.customer]!.name : order[sort.by]);
  const rows = $derived(
    base.filter((order) => status === 'all' || store.status[order.id] === status).sort((a, b) => {
      const [left, right] = [value(a), value(b)];
      return (typeof left === 'number' ? left - (right as number) : left.localeCompare(String(right))) * (sort.down ? -1 : 1);
    }),
  );
  const pages = $derived(Math.max(1, Math.ceil(rows.length / size)));
  const now = $derived(Math.min(page, pages));
  const shown = $derived(rows.slice((now - 1) * size, now * size));
  const all = $derived(shown.length > 0 && shown.every((order) => chosen.includes(order.id)));
  const filter = () => { page = 1; chosen = []; };
  const order = (by: typeof sort.by) => { sort = { by, down: sort.by === by ? !sort.down : by === 'id' || by === 'total' }; page = 1; };
  const direction = (by: string) => (sort.by === by ? (sort.down ? 'descending' : 'ascending') : 'none');
  const toggleAll = () => { const ids = shown.map((entry) => entry.id); chosen = all ? chosen.filter((id) => !ids.includes(id)) : [...new Set([...chosen, ...ids])]; };
  const change = (to: Status) => { setStatus(chosen, to, `${count(chosen.length, 'order')}: ${stepOf[to].label.toLowerCase()}.`); chosen = []; };
  const save = () => {
    const list = chosen.length ? rows.filter((entry) => chosen.includes(entry.id)) : rows;
    const text = [['Order', 'Date', 'Customer', 'Channel', 'Pieces', 'Total EUR', 'State'], ...list.map((entry) => [entry.id, entry.date, customerOf[entry.customer]!.name, entry.channel, pieces(entry), entry.total, stepOf[store.status[entry.id]!].label])].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([`\uFEFF${text}`], { type: 'text/csv' }));
    link.download = 'orders.csv';
    link.click();
    URL.revokeObjectURL(link.href);
    say(`${count(list.length, 'order')} saved to orders.csv.`);
  };
</script>

<div class="lead lead--row"><h1>Orders</h1><button type="button" class="btn" data-quiet onclick={save}><Icon name="download" />{chosen.length ? `Save ${chosen.length} as CSV` : 'Save the list as CSV'}</button></div>

<div class="tabs" role="group" aria-label="State of the order">
  <button type="button" aria-pressed={status === 'all'} onclick={() => { status = 'all'; filter(); }}>All <span>{base.length}</span></button>
  {#each steps as step}<button type="button" aria-pressed={status === step.id} onclick={() => { status = step.id; filter(); }}>{step.label} <span>{tally[step.id]}</span></button>{/each}
</div>

<div class="filters">
  <label class="filters__search"><span class="sr-only">Order number or customer</span><Icon name="search" /><input type="search" placeholder="Order number or customer" bind:value={words} oninput={filter} /></label>
  <label class="pick"><span>From</span><select bind:value={channel} onchange={filter}><option value="all">everywhere</option><option>Web shop</option><option>Counter</option><option>Phone</option></select></label>
  <label class="pick"><span>In</span><select bind:value={period} onchange={filter}><option value="7">the last 7 days</option><option value="30">the last 30 days</option><option value="90">the last 90 days</option><option value="all">all time</option></select></label>
</div>

{#if chosen.length}
  <div class="bulk" role="region" aria-label="Chosen orders">
    <p><b>{chosen.length} chosen</b></p>
    <button type="button" class="btn btn--small" onclick={() => change('picking')}>Start picking</button>
    <button type="button" class="btn btn--small" onclick={() => change('packed')}>Packed</button>
    <button type="button" class="btn btn--small" onclick={() => change('sent')}>Sent</button>
    <button type="button" class="textbtn" onclick={() => (chosen = [])}>Clear</button>
  </div>
{/if}

<p class="sr-only" role="status">{count(rows.length, 'order')} found</p>
{#if shown.length}
  <table class="table table--orders">
    <caption class="sr-only">Orders, page {now} of {pages}</caption>
    <thead>
      <tr>
        <th scope="col" class="cell-check"><input type="checkbox" aria-label="Choose all on this page" checked={all} onchange={toggleAll} /></th>
        {#each [['id', 'Order'], ['customer', 'Customer'], ['due', 'Leaves by']] as const as [by, label]}<th scope="col" aria-sort={direction(by)}><button type="button" class="sort" onclick={() => order(by)}>{label}<Icon name={sort.by === by && !sort.down ? 'up' : 'down'} size={14} /></button></th>{/each}
        <th scope="col">From</th><th scope="col">State</th>
        <th scope="col" class="num" aria-sort={direction('total')}><button type="button" class="sort" onclick={() => order('total')}>Total<Icon name={sort.by === 'total' && !sort.down ? 'up' : 'down'} size={14} /></button></th>
      </tr>
    </thead>
    <tbody>
      {#each shown as entry (entry.id)}
        <tr data-chosen={chosen.includes(entry.id) ? '' : undefined}>
          <td class="cell-check"><input type="checkbox" aria-label="Choose order {entry.id}" value={entry.id} bind:group={chosen} /></td>
          <th scope="row" class="cell-id"><button type="button" class="link" onclick={() => (open = entry.id)}>{entry.id}</button></th>
          <td class="cell-who">{customerOf[entry.customer]!.name}<small>{count(pieces(entry), 'piece')}, came in {day(entry.date)}</small></td>
          <td class="cell-due" data-late={entry.due <= TODAY && ['pick', 'picking'].includes(store.status[entry.id]!) ? '' : undefined}>{entry.due === TODAY ? 'today' : day(entry.due)}</td>
          <td class="cell-from">{entry.channel}</td>
          <td class="cell-state"><State status={store.status[entry.id]!} /></td>
          <td class="num cell-total">{euro(entry.total)}</td>
        </tr>
      {/each}
    </tbody>
  </table>
  <nav class="pager" aria-label="Pages of the list">
    <button type="button" class="btn btn--small" data-quiet disabled={now === 1} onclick={() => (page = now - 1)}><Icon name="left" />Newer</button>
    <p>{(now - 1) * size + 1} to {Math.min(now * size, rows.length)} of {rows.length}</p>
    <button type="button" class="btn btn--small" data-quiet disabled={now === pages} onclick={() => (page = now + 1)}>Older<Icon name="right" /></button>
  </nav>
{:else}
  <div class="empty"><p><b>No order fits.</b> Try a longer period or fewer filters.</p><button type="button" class="btn" onclick={() => { words = ''; channel = 'all'; period = 'all'; status = 'all'; filter(); }}>Show all orders</button></div>
{/if}
<OrderSheet bind:id={open} />
