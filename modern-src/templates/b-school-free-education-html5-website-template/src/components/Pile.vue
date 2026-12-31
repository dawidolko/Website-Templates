<script setup lang="ts">
/* The term: chosen books lie on a pile, and the week shows when they meet and when they collide. */
import { computed, onMounted, ref } from 'vue';
import { books, days, facultyOf, full, perCredit, site } from '../site.config';
import { bookOf, clashes, credits, load, save } from '../lib/pile';

const pile = ref<string[]>(['arguing', 'statistics', 'chair']);
const next = ref('');
const example = ref(true);
const sum = computed(() => credits(pile.value));
const pairs = computed(() => clashes(pile.value));
const rest = computed(() => books.filter((book) => !pile.value.includes(book.id)));
const hours = Array.from({ length: 11 }, (_, index) => 9 + index);
const week = computed(() =>
  days.map((name, day) => ({
    name,
    classes: pile.value
      .map(bookOf)
      .flatMap((book) => book.times.filter(([on]) => on === day).map(([, hour]) => ({ book, hour })))
      .sort((one, two) => one.hour - two.hour)
      .map((entry, index, all) => ({ ...entry, hits: all.some((other) => other !== entry && Math.abs(other.hour - entry.hour) < 2 && other.book !== entry.book), side: all.slice(0, index).some((other) => entry.hour - other.hour < 2) })),
  })),
);
const say = computed(() => (!sum.value ? 'An empty table. Pull something out.' : sum.value > full ? `That is ${sum.value - full} more than a term holds. Something has to go back.` : sum.value === full ? 'A full term. Sleep is also a subject.' : sum.value >= 20 ? 'Plenty, also beside a job.' : `Room for ${full - sum.value} more.`));

const keep = (ids: string[]) => {
  pile.value = ids;
  example.value = false;
  save(ids);
};
const add = () => {
  if (next.value) keep([...pile.value, next.value]);
  next.value = '';
};
onMounted(() => {
  const kept = load();
  if (!kept.length) return;
  pile.value = kept;
  example.value = false;
});
</script>

<template>
  <div class="pile">
    <div class="pile__table">
      <TransitionGroup name="fall" tag="ul" class="pile__books">
        <li v-for="(id, index) in [...pile].reverse()" :key="id" :style="{ '--c': facultyOf(bookOf(id)).color, '--on': facultyOf(bookOf(id)).on, '--credits': bookOf(id).credits, '--shift': ((index * 37 + bookOf(id).tall) % 9) - 4, '--long': bookOf(id).tall }">
          <span class="pile__title">{{ bookOf(id).title }}</span><span>{{ bookOf(id).credits }}</span>
          <button type="button" :aria-label="`Put back: ${bookOf(id).title}`" @click="keep(pile.filter((entry) => entry !== id))">&times;</button>
        </li>
      </TransitionGroup>
      <div class="pile__board" aria-hidden="true" />
      <form class="pile__add" @submit.prevent="add">
        <div class="field"><label for="next">Add a book</label><span class="field__select"><select id="next" v-model="next"><option value="">Choose one</option><option v-for="book in rest" :key="book.id" :value="book.id">{{ book.title }}, {{ book.credits }} credits</option></select></span></div>
        <button type="submit" class="btn">Add</button>
      </form>
    </div>
    <div class="pile__sum">
      <p class="pile__big"><output>{{ sum }}</output> credits</p>
      <div class="pile__meter" aria-hidden="true"><i v-for="dot in full" :key="dot" :data-on="dot <= sum" /></div>
      <p role="status">{{ say }}</p>
      <p v-if="example">This pile is an example. It becomes yours when you change it.</p>
      <ul v-if="pairs.length" class="pile__hits"><li v-for="[one, two] in pairs" :key="one.id + two.id">{{ one.title }} and {{ two.title }} meet at the same hour.</li></ul>
      <p class="pile__cost">{{ site.currency }}{{ sum * perCredit }} for the term, {{ site.currency }}{{ perCredit }} a credit</p>
      <a class="btn" href="apply.html">Apply with this pile</a>
    </div>
    <section class="week">
      <h2>Your week</h2>
      <div class="week__grid">
        <ol class="week__hours" aria-hidden="true"><li v-for="hour in hours" :key="hour">{{ hour }}:00</li></ol>
        <div v-for="day in week" :key="day.name" class="week__day">
          <h3>{{ day.name }}</h3>
          <p v-if="!day.classes.length" class="week__free">Free</p>
          <ul>
            <li v-for="entry in day.classes" :key="entry.book.id" :data-hits="entry.hits" :data-side="entry.side" :style="{ '--row': entry.hour - 8, '--c': facultyOf(entry.book).color, '--on': facultyOf(entry.book).on }"><b>{{ entry.hour }}:00</b> {{ entry.book.title }}<span v-if="entry.hits" class="week__hit">Collides</span></li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
