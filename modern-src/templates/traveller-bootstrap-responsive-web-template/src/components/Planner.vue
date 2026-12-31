<script setup lang="ts">
/* The planner: a trip, a number of days, and the map that shows how far that takes you. */
import { computed, ref, watch } from 'vue';
import { site, trips } from '../site.config';
import Sheet from './Sheet.vue';

const at = ref(0);
const trip = computed(() => trips[at.value]!);
const days = ref(trip.value.days.length);
const walked = computed(() => trip.value.days.slice(0, days.value));
const km = computed(() => walked.value.reduce((sum, day) => sum + day.km, 0));
const up = computed(() => walked.value.reduce((sum, day) => sum + day.up, 0));
watch(trip, (next) => (days.value = next.days.length));
</script>

<template>
  <div class="planner">
    <Sheet :trip="trip" :days="days" />
    <div class="planner__card">
      <h1>How far do your days take you?</h1>
      <fieldset class="planner__trips">
        <legend class="sr-only">Trip</legend>
        <label v-for="(entry, index) in trips" :key="entry.id"><input v-model="at" type="radio" name="trip" :value="index" /><span>{{ entry.name }}</span></label>
      </fieldset>
      <div class="planner__days">
        <label for="days">I have <strong>{{ days }}</strong> {{ days === 1 ? 'day' : 'days' }}</label>
        <input id="days" :key="trip.id" v-model.number="days" type="range" min="1" :max="trip.days.length" />
      </div>
      <p class="planner__sum" role="status"><span><strong>{{ km }}</strong> km on foot</span><span><strong>{{ up }}</strong> m up</span><span><strong>{{ site.currency }}{{ days * trip.price }}</strong> on your own</span></p>
      <p>You end at <strong>{{ walked[walked.length - 1]!.name }}</strong>. {{ walked[walked.length - 1]!.text }}</p>
      <a class="btn" :href="`trips/${trip.id}.html`">See this trip day by day</a>
    </div>
  </div>
</template>
