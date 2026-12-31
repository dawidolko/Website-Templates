<script lang="ts">
  /* What a month costs: length, company and how often. */
  import { price, site } from '../site.config';

  let length = $state(1);
  let size = $state(0);
  let often = $state(1);
  const one = $derived(Math.round(price.base * price.lengths[length]!.factor * price.sizes[size]!.factor));
</script>

<div class="sum">
  <div class="sum__ask">
    <fieldset><legend>How long</legend><div class="notches">{#each price.lengths as entry, index (entry.minutes)}<label><input type="radio" name="length" value={index} bind:group={length} /><span>{entry.minutes} minutes</span></label>{/each}</div></fieldset>
    <fieldset><legend>With whom</legend><div class="notches">{#each price.sizes as entry, index (entry.name)}<label><input type="radio" name="size" value={index} bind:group={size} /><span>{entry.name}</span></label>{/each}</div></fieldset>
    <fieldset><legend>How often</legend><div class="notches">{#each [1, 2, 3] as times (times)}<label><input type="radio" name="often" value={times} bind:group={often} /><span>{['Once', 'Twice', 'Three times'][times - 1]} a week</span></label>{/each}</div></fieldset>
  </div>
  <p class="sum__total" role="status"><strong>{site.currency}{one * often * 4}</strong> a month for {often * 4} lessons, {site.currency}{one} each</p>
</div>
