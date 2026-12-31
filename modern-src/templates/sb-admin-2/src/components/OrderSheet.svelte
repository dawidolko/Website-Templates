<!-- One order in a sheet at the side: what to pick, where it lies, who it is for and the next step. -->
<script lang="ts">
  import { count, customerOf, day, euro, orderOf, pieces, productOf, stepOf, type Status } from '../lib/data';
  import { setStatus, store } from '../lib/store.svelte';
  import Icon from './Icon.svelte';
  import State from './State.svelte';

  let { id = $bindable() }: { id: string } = $props();
  let sheet: HTMLDialogElement;
  let picked = $state<string[]>([]);
  const order = $derived(orderOf[id]);
  const lines = $derived(order ? order.lines.map((line) => ({ ...line, product: productOf[line.sku]! })).sort((a, b) => a.product.bin.localeCompare(b.product.bin)) : []);
  const next: Partial<Record<Status, [Status, string]>> = { pick: ['picking', 'Start picking'], picking: ['packed', 'Mark as packed'], packed: ['sent', 'Hand over to the courier'], sent: ['returned', 'Take back'] };
  const go = $derived(order && next[store.status[id]!]);

  $effect(() => {
    if (!id || sheet.open) return;
    picked = [];
    sheet.showModal();
  });
</script>

<dialog class="sheet" bind:this={sheet} onclose={() => (id = '')} onclick={(event) => event.target === sheet && sheet.close()} aria-labelledby="sheet-title">
  {#if order}
    {@const customer = customerOf[order.customer]!}
    <div class="sheet__in">
      <header>
        <h2 id="sheet-title">Order {order.id}</h2>
        <button type="button" class="iconbtn" aria-label="Close" onclick={() => sheet.close()}><Icon name="close" /></button>
      </header>
      <p class="flex flex-wrap items-center gap-x-4 gap-y-1"><State status={store.status[id]!} /><span class="text-muted">{order.channel}, {day(order.date, { weekday: 'long', day: 'numeric', month: 'long' })}</span></p>
      <h3>To take from the shelves</h3>
      <ul class="picks">
        {#each lines as line (line.sku)}
          <li>
            <label>
              <input type="checkbox" value={line.sku} bind:group={picked} />
              <span class="tag">{line.product.bin}</span>
              <span class="picks__name">{line.product.name}{#if store.stock[line.sku]! < line.qty}<em>only {store.stock[line.sku]} left</em>{/if}</span>
              <b>{line.qty} ×</b>
            </label>
          </li>
        {/each}
      </ul>
      <p class="text-muted">{picked.length} of {lines.length} ticked, {count(pieces(order), 'piece')} together</p>
      <h3>For</h3>
      <p><b>{customer.name}</b><br />{customer.town}<br />{customer.email}</p>
      {#if order.note}<p class="note">{order.note}</p>{/if}
      <dl class="facts">
        <div><dt>Leaves by</dt><dd>{day(order.due, { weekday: 'short', day: 'numeric', month: 'short' })}</dd></div>
        <div><dt>Total</dt><dd>{euro(order.total)}</dd></div>
      </dl>
      {#if go}<button type="button" class="btn" data-quiet={go[0] === 'returned' ? '' : undefined} onclick={() => { setStatus([id], go[0], `Order ${id}: ${stepOf[go[0]].label.toLowerCase()}.`); }}>{go[1]}</button>{/if}
    </div>
  {/if}
</dialog>
