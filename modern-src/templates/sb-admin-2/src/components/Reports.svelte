<!-- Reports for a chosen period: sales against the period before, bays, busy hours and best sellers. -->
<script lang="ts">
  import { TODAY, addDays, bays, count, day, euro, orders, productOf, products } from '../lib/data';
  import Bars from './Bars.svelte';

  let span = $state(30);
  let channel = $state('all');
  const sold = $derived(orders.filter((order) => order.status !== 'returned' && (channel === 'all' || order.channel === channel)));
  const inside = $derived(sold.filter((order) => order.date > addDays(TODAY, -span)));
  const earlier = $derived(sold.filter((order) => order.date <= addDays(TODAY, -span) && order.date > addDays(TODAY, -2 * span)));
  const sum = (list: typeof orders) => list.reduce((all, order) => all + order.total, 0);
  const change = $derived(sum(earlier) ? Math.round((sum(inside) / sum(earlier) - 1) * 100) : 0);
  const bars = $derived.by(() => {
    const width = span === 90 ? 7 : span === 30 ? 2 : 1;
    const parts = Math.floor(span / width);
    return Array.from({ length: parts }, (_, index) => {
      const last = addDays(TODAY, -(parts - 1 - index) * width);
      const first = addDays(last, 1 - width);
      const within = (list: typeof orders, back: number) => list.filter((order) => order.date >= addDays(first, -back) && order.date <= addDays(last, -back));
      return { label: day(first), long: width === 1 ? day(first, { weekday: 'long', day: 'numeric', month: 'long' }) : `${day(first)} to ${day(last)}`, value: sum(within(sold, 0)), before: sum(within(sold, span)), orders: within(sold, 0).length };
    });
  });
  const tally = $derived.by(() => {
    const result: Record<string, { qty: number; money: number }> = {};
    for (const order of inside) for (const line of order.lines) {
      const entry = (result[line.sku] ??= { qty: 0, money: 0 });
      entry.qty += line.qty;
      entry.money += line.qty * productOf[line.sku]!.price;
    }
    return result;
  });
  const groups = $derived(bays.map(({ group }) => ({ group, money: products.filter((product) => product.group === group).reduce((all, product) => all + (tally[product.sku]?.money ?? 0), 0) })).sort((a, b) => b.money - a.money));
  const best = $derived(products.filter((product) => tally[product.sku]).map((product) => ({ product, ...tally[product.sku]! })).sort((a, b) => b.qty - a.qty).slice(0, 8));
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  const busy = $derived(weekdays.map((_, index) => hours.map((hour) => inside.filter((order) => new Date(`${order.date}T12:00:00Z`).getUTCDay() === index + 1 && order.hour === hour).length)));
  const most = $derived(Math.max(...busy.flat(), 1));
</script>

<div class="lead"><h1>Reports</h1></div>
<div class="filters filters--reports">
  <div class="tabs" role="group" aria-label="Period">{#each [[14, 'Two weeks'], [30, '30 days'], [90, '90 days']] as const as [value, label]}<button type="button" aria-pressed={span === value} onclick={() => (span = value)}>{label}</button>{/each}</div>
  <label class="pick"><span>From</span><select bind:value={channel}><option value="all">everywhere</option><option>Web shop</option><option>Counter</option><option>Phone</option></select></label>
</div>
<section class="pane" aria-labelledby="sales">
  <div class="pane__top"><h2 id="sales">Sales</h2></div>
  <p class="headline" role="status"><b>{euro(sum(inside))}</b> from {count(inside.length, 'order')}, {change === 0 ? 'the same as' : `${Math.abs(change)}% ${change > 0 ? 'more than' : 'less than'}`} in the {span} days before.</p>
  <Bars {bars} name="Sales" />
</section>
<div class="split">
  <section class="pane" aria-labelledby="bays"><div class="pane__top"><h2 id="bays">Sales by bay</h2></div>
    <ul class="ranks ranks--money">{#each groups as { group, money } (group)}<li><span>{group}</span><i style="--fill:{groups[0]!.money ? (money / groups[0]!.money) * 100 : 0}%"></i><b>{euro(money)}</b></li>{/each}</ul>
  </section>
  <section class="pane" aria-labelledby="best"><div class="pane__top"><h2 id="best">Sold most</h2></div>
    <table class="table"><thead><tr><th scope="col">Product</th><th scope="col" class="num">Pieces</th><th scope="col" class="num">Sales</th></tr></thead>
      <tbody>{#each best as { product, qty, money } (product.sku)}<tr><th scope="row"><a class="link" href="stock.html?open={product.sku}">{product.name}</a></th><td class="num">{qty}</td><td class="num">{euro(money)}</td></tr>{/each}</tbody></table>
  </section>
</div>
<section class="pane" aria-labelledby="busy">
  <div class="pane__top"><h2 id="busy">When orders come in</h2><p class="text-muted">Number of orders by weekday and hour</p></div>
  <div class="scroller" tabindex="0" role="region" aria-label="Orders by weekday and hour, table">
    <table class="heat"><thead><tr><td></td>{#each hours as hour}<th scope="col">{hour}</th>{/each}</tr></thead>
      <tbody>{#each weekdays as name, row}<tr><th scope="row">{name}</th>{#each hours as _, column}{@const value = busy[row]![column]!}<td style="--heat:{Math.round((value / most) * 100)}%" data-strong={value / most > 0.5 ? '' : undefined}>{value || ''}<span class="sr-only">{value ? '' : '0'}</span></td>{/each}</tr>{/each}</tbody></table>
  </div>
</section>
