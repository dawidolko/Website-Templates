<script lang="ts">
  /* Four weeks: how late each train came in, and how many beds were sold. */
  import { nights, trains } from '../lib/night';

  let id = $state('401');
  let width = $state(1100);
  const high = 340;
  const most = 100;
  const left = 34;
  const x = (index: number) => left + 12 + (index / (nights.length - 1)) * (width - left - 24);
  const y = (minutes: number) => high - 34 - (minutes / most) * (high - 54);
  const train = $derived(trains.find((one) => one.id === id)!);
  const mine = $derived(nights.map((night) => ({ day: night.day, minutes: night.late.find((one) => one.id === id)!.minutes })));
  const good = $derived(mine.filter((night) => night.minutes <= 15).length);
  const worst = $derived(mine.toSorted((a, b) => b.minutes - a.minutes)[0]!);
  const sold = (kind: 'Sleeper' | 'Couchette') => nights.map((night, index) => `${x(index).toFixed(1)} ${(high - 34 - (night.sold[kind] / 100) * (high - 54)).toFixed(1)}`).join('L');
</script>

<div class="head"><h1>The last 28 nights</h1><p>{train.id} {train.name} came in within 15 minutes on {good} nights. The worst was {worst.day}, {worst.minutes} minutes late.</p></div>
<div class="pick" role="group" aria-label="Choose a train">
  {#each trains as one}<button type="button" aria-pressed={id === one.id} onclick={() => (id = one.id)}><strong>{one.id}</strong><span>{one.name}</span></button>{/each}
</div>
<section aria-labelledby="late">
  <h2 id="late">Minutes late at the last station</h2>
  <div class="chart" bind:clientWidth={width}>
    <svg width="100%" height={high} viewBox={`0 0 ${width} ${high}`} role="img" aria-label={`Minutes late of train ${id} on 28 nights, with the other trains behind. All numbers are in the table below.`}>
      <rect class="chart__good" x={left} y={y(15)} width={width - left} height={y(0) - y(15)}></rect>
      {#each [0, 15, 30, 60, 90] as step}<path class="graph__station" d={`M${left} ${y(step)}H${width}`}></path><text class="graph__time" x={left - 8} y={y(step) + 4} text-anchor="end">{step}</text>{/each}
      {#each nights as night, index}
        {#each night.late.filter((one) => one.id !== id) as one}<circle class="chart__other" cx={x(index)} cy={y(Math.min(most, one.minutes))} r="3"></circle>{/each}
        <path class="chart__stem" d={`M${x(index)} ${y(0)}V${y(Math.min(most, mine[index]!.minutes))}`}></path>
        <circle class="chart__mine" class:chart__mine--late={mine[index]!.minutes > 15} cx={x(index)} cy={y(Math.min(most, mine[index]!.minutes))} r="6"></circle>
        {#if index % (width < 640 ? 7 : 3) === 0}<text class="graph__time" x={index === nights.length - 1 ? width - 4 : x(index)} y={high - 10} text-anchor={index === nights.length - 1 ? 'end' : index ? 'middle' : 'start'}>{night.day.split(' ').slice(1).join(' ')}</text>{/if}
      {/each}
    </svg>
  </div>
</section>
<section aria-labelledby="sold">
  <h2 id="sold">Beds sold, of a hundred</h2>
  <div class="chart">
    <svg width="100%" height={high} viewBox={`0 0 ${width} ${high}`} role="img" aria-label="Beds sold in the sleeper and in the couchettes on 28 nights. Weekends are fuller. All numbers are in the table below.">
      {#each [0, 25, 50, 75, 100] as step}{@const at = high - 34 - (step / 100) * (high - 54)}<path class="graph__station" d={`M${left} ${at}H${width}`}></path><text class="graph__time" x={left - 8} y={at + 4} text-anchor="end">{step}</text>{/each}
      <path class="chart__line" d={`M${sold('Sleeper')}`}></path><path class="chart__line chart__line--two" d={`M${sold('Couchette')}`}></path>
      <text class="chart__name" x={width - 6} y={24} text-anchor="end">Sleeper, solid</text><text class="chart__name chart__name--two" x={width - 6} y={high - 48} text-anchor="end">Couchette, dashed</text>
      {#each nights as night, index}{#if index % (width < 640 ? 7 : 3) === 0}<text class="graph__time" x={index === nights.length - 1 ? width - 4 : x(index)} y={high - 10} text-anchor={index === nights.length - 1 ? 'end' : index ? 'middle' : 'start'}>{night.day.split(' ').slice(1).join(' ')}</text>{/if}{/each}
    </svg>
  </div>
  <details class="data"><summary>All numbers in a table</summary>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="data__wide" tabindex="0" role="region" aria-label="Numbers of 28 nights"><table><thead><tr><th scope="col">Night</th>{#each trains as one}<th scope="col">{one.id} late</th>{/each}<th scope="col">Sleeper sold</th><th scope="col">Couchette sold</th></tr></thead>
      <tbody>{#each nights as night}<tr><th scope="row">{night.day}</th>{#each night.late as one}<td>{one.minutes}</td>{/each}<td>{night.sold.Sleeper}</td><td>{night.sold.Couchette}</td></tr>{/each}</tbody></table></div>
  </details>
</section>
