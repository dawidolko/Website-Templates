<script lang="ts">
  /* The timetable with two filters. An address such as lessons.html?for=violin opens it filtered. */
  import { onMount } from 'svelte';
  import { instruments, lessons, people, type Name, type People } from '../site.config';

  let what = $state<Name | 'all'>('all');
  let who = $state<People | 'all'>('all');
  const found = $derived(lessons.filter((lesson) => (what === 'all' || lesson.what === what) && (who === 'all' || lesson.who === who)));
  const days = $derived([...new Set(found.map((lesson) => lesson.day))]);

  onMount(() => {
    const wanted = new URLSearchParams(location.search).get('for');
    what = instruments.find((entry) => entry.id === wanted)?.id ?? 'all';
  });
</script>

<div class="filters">
  <div class="field"><label for="what">Instrument</label><span class="field__select"><select id="what" bind:value={what}><option value="all">All four</option>{#each instruments as entry (entry.id)}<option value={entry.id}>{entry.name}</option>{/each}</select></span></div>
  <div class="field"><label for="who">For</label><span class="field__select"><select id="who" bind:value={who}><option value="all">Everybody</option>{#each Object.entries(people) as [id, name] (id)}<option value={id}>{name}</option>{/each}</select></span></div>
  <p role="status">{found.length === 0 ? 'Nothing like that yet. Ask us, we may open a group.' : `${found.length} ${found.length === 1 ? 'group' : 'groups'} a week`}</p>
</div>
<div class="week">
  {#each days as day (day)}
    <section aria-label={day}>
      <h2>{day}</h2>
      <ul>
        {#each found.filter((lesson) => lesson.day === day) as lesson (lesson.time)}
          <li style={`--band:var(--${lesson.what})`}>
            <time datetime={lesson.time}>{lesson.time}</time>
            <strong>{lesson.name}</strong>
            <span>{instruments.find((entry) => entry.id === lesson.what)?.name}, {people[lesson.who].toLowerCase()}, {lesson.room.toLowerCase()}</span>
            {#if lesson.full}<em>Full, ask for the waiting list</em>{/if}
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
