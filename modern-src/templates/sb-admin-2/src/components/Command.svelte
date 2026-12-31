<!-- Search over pages, orders, products and customers. Opens with Ctrl K, Cmd K or the button. -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { customers, orders, products } from '../lib/data';
  import type { IconName } from '../lib/icons';
  import { site } from '../site.config';
  import Icon from './Icon.svelte';

  interface Entry { href: string; label: string; hint: string; icon: IconName }
  const entries: Entry[] = [
    ...site.menu.flatMap((part) => part.links.map((link) => ({ href: link.href.slice(1), label: link.label, hint: 'Page', icon: link.icon }))),
    ...products.map((product) => ({ href: `stock.html?open=${product.sku}`, label: product.name, hint: `Bin ${product.bin}`, icon: 'rack' as const })),
    ...customers.map((customer) => ({ href: `customers.html?open=${customer.id}`, label: customer.name, hint: customer.town, icon: 'people' as const })),
    ...orders.map((order) => ({ href: `orders.html?open=${order.id}`, label: `Order ${order.id}`, hint: order.channel, icon: 'orders' as const })),
  ];
  let box: HTMLDialogElement;
  let words = $state('');
  let active = $state(0);
  const found = $derived.by(() => {
    const parts = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return entries.filter((entry) => parts.every((part) => `${entry.label} ${entry.hint}`.toLowerCase().includes(part))).slice(0, 8);
  });
  const show = () => { words = ''; active = 0; if (!box.open) box.showModal(); };
  onMount(() => {
    const keys = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); show(); } };
    const click = (event: MouseEvent) => { if ((event.target as HTMLElement).closest('[data-search]')) show(); };
    document.addEventListener('keydown', keys);
    document.addEventListener('click', click);
    return () => { document.removeEventListener('keydown', keys); document.removeEventListener('click', click); };
  });
  const move = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') active = (active + 1) % found.length;
    else if (event.key === 'ArrowUp') active = (active - 1 + found.length) % found.length;
    else if (event.key === 'Enter' && found[active]) location.href = found[active]!.href;
    else return;
    event.preventDefault();
  };
</script>

<dialog class="command" bind:this={box} aria-label="Search the panel" onclick={(event) => event.target === box && box.close()}>
  <div class="command__in">
    <div class="command__line"><Icon name="search" /><input type="text" role="combobox" aria-expanded="true" aria-controls="command-list" aria-activedescendant={found.length ? `command-${active}` : undefined} aria-label="Page, order, product or customer" placeholder="Page, order, product or customer" autocomplete="off" bind:value={words} oninput={() => (active = 0)} onkeydown={move} /><button type="button" class="iconbtn" aria-label="Close" onclick={() => box.close()}><Icon name="close" /></button></div>
    <ul id="command-list" role="listbox" aria-label="Results">
      {#each found as entry, index (entry.href)}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <li id="command-{index}" role="option" aria-selected={index === active} onpointerenter={() => (active = index)} onclick={() => (location.href = entry.href)}><Icon name={entry.icon} /><span>{entry.label}</span><small>{entry.hint}</small></li>
      {/each}
    </ul>
    <p class="command__none" role="status">{found.length ? '' : `Nothing found for "${words}".`}</p>
  </div>
</dialog>
