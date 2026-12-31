<script lang="ts">
  /* The register: every boat with its size and berth, to sort and to filter. */
  import { onMount } from 'svelte';
  import { hull, metres, scale } from '../lib/harbour';
  import { all, load, store } from '../lib/store.svelte';

  onMount(load);
  type Key = 'name' | 'berth' | 'long' | 'deep' | 'skipper';
  let words = $state('');
  let who = $state('all');
  let by = $state<Key>('name');
  let up = $state(true);
  const heads: { key: Key; text: string }[] = [{ key: 'name', text: 'Boat' }, { key: 'berth', text: 'Berth' }, { key: 'long', text: 'Long' }, { key: 'deep', text: 'Deep' }, { key: 'skipper', text: 'Skipper' }];
  const list = $derived(
    all()
      .map((boat) => ({ ...boat, berth: store.where[boat.id] ?? '' }))
      .filter((boat) => (who === 'all' || (who === 'season' ? boat.season : who === 'guest' ? !boat.season && boat.berth : !boat.berth)) && `${boat.name} ${boat.skipper} ${boat.berth} ${boat.from}`.toLowerCase().includes(words.trim().toLowerCase()))
      .sort((a, b) => (up ? 1 : -1) * (typeof a[by] === 'number' ? Number(a[by]) - Number(b[by]) : String(a[by] || 'zz').localeCompare(String(b[by] || 'zz'), 'en', { numeric: true }))),
  );
  const sort = (key: Key) => { up = by === key ? !up : true; by = key; };
</script>

<h1>Boats</h1>
<div class="filters">
  <div class="field"><label for="words">Name, skipper or berth</label><input id="words" type="search" bind:value={words} autocomplete="off" /></div>
  <fieldset class="chips"><legend>Show</legend>{#each [['all', 'All'], ['season', 'For the season'], ['guest', 'Guests'], ['due', 'Coming in']] as [id, text]}<label><input type="radio" name="who" value={id} bind:group={who} /><span>{text}</span></label>{/each}</fieldset>
</div>
<p class="count" role="status">{list.length} {list.length === 1 ? 'boat' : 'boats'}, side by side {metres(list.reduce((sum, boat) => sum + boat.wide, 0))} wide</p>
{#if list.length}
  <table class="fleet">
    <thead><tr>{#each heads as head}<th scope="col" aria-sort={by === head.key ? (up ? 'ascending' : 'descending') : undefined}><button type="button" onclick={() => sort(head.key)}>{head.text}<i aria-hidden="true">{by === head.key ? (up ? '▲' : '▼') : ''}</i></button></th>{/each}<th scope="col">To scale</th></tr></thead>
    <tbody>{#each list as boat (boat.id)}
      <tr><th scope="row"><a class="link" href={`index.html?boat=${boat.id}`}>{boat.name}</a><small>{boat.kind}, {boat.season ? 'season' : boat.berth ? `from ${boat.from}` : 'coming in'}</small></th><td data-head="Berth">{boat.berth || 'none yet'}</td><td data-head="Long">{metres(boat.long)}</td><td data-head="Deep">{metres(boat.deep)}</td><td data-head="Skipper">{boat.skipper}</td>
      <td class="fleet__hull"><svg viewBox={`-2 -18 ${16 * scale} 36`} preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path class={`hull hull--${boat.kind}`} d={hull(boat)}></path></svg></td></tr>
    {/each}</tbody>
  </table>
{:else}<p class="empty">No boat fits. Change the words or show all of them.</p>{/if}
