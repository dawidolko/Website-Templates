<script lang="ts">
  /* The price: one or more courses, a pace and the number of parts. The second course is cheaper. */
  import { courses, paces, parts, second, site } from '../site.config';

  let chosen = $state<string[]>(['ui']);
  let pace = $state('evening');
  let part = $state(3);
  const how = $derived(paces.find((entry) => entry.id === pace)!);
  const items = $derived(
    courses
      .filter((course) => chosen.includes(course.id))
      .sort((one, two) => two.price - one.price)
      .map((course, index) => ({ ...course, sum: Math.round((course.price * how.factor * (index ? second : 1)) / 10) * 10, less: index > 0 })),
  );
  const total = $derived(items.reduce((sum, item) => sum + item.sum, 0));
</script>

<div class="bill">
  <form onsubmit={(event) => event.preventDefault()}>
    <fieldset><legend>Courses</legend>{#each courses as course (course.id)}<label class="big"><input type="checkbox" value={course.id} bind:group={chosen} /><span>{course.name}</span></label>{/each}</fieldset>
    <fieldset><legend>Pace</legend>{#each paces as entry (entry.id)}<label class="pick"><input type="radio" name="pace" value={entry.id} bind:group={pace} /><span>{entry.name}</span></label>{/each}</fieldset>
    <fieldset><legend>Pay in</legend>{#each parts as entry (entry)}<label class="pick"><input type="radio" name="part" value={entry} bind:group={part} /><span>{entry === 1 ? 'One go' : `${entry} parts`}</span></label>{/each}</fieldset>
  </form>
  <div class="slip">
    <ul>{#each items as item (item.id)}<li><span>{item.name}{item.less ? ', 20% off' : ''}</span><b>{site.currency}{item.sum}</b></li>{:else}<li><span>Nothing yet. Tick a course.</span></li>{/each}</ul>
    <p class="slip__sum" role="status">{#if part > 1 && total}<span>{part} times</span> {site.currency}{Math.ceil(total / part)}{:else}<span>In total</span> {site.currency}{total}{/if}</p>
    <p>{how.name}, {how.text}. {part > 1 ? 'Parts cost nothing extra.' : ''}</p>
    <a class="btn" href={`contact.html?for=${chosen.join(',')}`}>Keep a chair for me</a>
  </div>
</div>
