<script setup lang="ts">
/* The shelf: every course is a spine. A pressed one comes out and lies open below. */
import { computed, onMounted, ref } from 'vue';
import { beginOpen, books, faculties, facultyOf, full, weeks, when } from '../site.config';
import { credits, load, save } from '../lib/pile';

const open = ref(beginOpen);
const faculty = ref('all');
const pile = ref<string[]>([]);
const book = computed(() => books.find((entry) => entry.id === open.value)!);
const color = computed(() => facultyOf(book.value));
const inside = computed(() => pile.value.includes(open.value));
const sum = computed(() => credits(pile.value));

const turn = () => {
  pile.value = inside.value ? pile.value.filter((id) => id !== open.value) : [...pile.value, open.value];
  save(pile.value);
};
onMounted(() => {
  pile.value = load();
  const wanted = new URLSearchParams(location.search).get('book');
  if (books.some((entry) => entry.id === wanted)) open.value = wanted!;
});
</script>

<template>
  <div class="shelf">
    <fieldset class="shelf__sift">
      <legend>Faculty</legend>
      <label v-for="entry in [{ id: 'all', name: 'All', color: '' }, ...faculties]" :key="entry.id"><input v-model="faculty" type="radio" name="faculty" :value="entry.id" /><span><i v-if="entry.color" :style="{ background: entry.color }" />{{ entry.name }}</span></label>
    </fieldset>
    <ul class="shelf__row">
      <li v-for="entry in books" :key="entry.id" :style="{ '--wide': entry.credits }">
        <button type="button" class="spine" :class="[`spine--${entry.credits}`, { 'spine--turned': faculty !== 'all' && faculty !== entry.faculty }]" :aria-expanded="open === entry.id" aria-controls="book" :style="{ '--c': facultyOf(entry).color, '--on': facultyOf(entry).on, '--tall': entry.tall }" @click="open = entry.id">
          <span class="spine__title">{{ entry.title }}</span>
          <span class="spine__foot">{{ entry.credits }}<span class="sr-only"> credits</span></span>
          <i v-if="pile.includes(entry.id)" class="spine__mark" />
        </button>
      </li>
    </ul>
    <article id="book" class="open" :style="{ '--c': color.color, '--on': color.on }" :aria-label="book.title">
      <div class="open__page">
        <h2>{{ book.title }}</h2>
        <p class="open__text">{{ book.text }}</p>
        <ol><li v-for="(chapter, index) in book.chapters" :key="chapter"><span>{{ chapter }}</span><i /><b>{{ [7, 63, 121][index] }}</b></li></ol>
      </div>
      <div class="open__page">
        <dl>
          <div><dt>Faculty</dt><dd>{{ color.name }}</dd></div>
          <div><dt>Credits</dt><dd>{{ book.credits }}</dd></div>
          <div><dt>When</dt><dd>{{ when(book) }}, {{ weeks }} weeks</dd></div>
          <div><dt>Where</dt><dd>{{ book.room }}</dd></div>
          <div><dt>Exam</dt><dd>{{ book.exam }}</dd></div>
        </dl>
        <div class="open__do">
          <button type="button" class="btn" :aria-pressed="inside" @click="turn">{{ inside ? 'Take it off my pile' : 'Put it on my pile' }}</button>
          <p role="status"><a v-if="sum" class="link" href="pile.html">{{ sum }} of {{ full }} credits on your pile</a><template v-else>Your pile is empty.</template></p>
        </div>
      </div>
    </article>
  </div>
</template>
