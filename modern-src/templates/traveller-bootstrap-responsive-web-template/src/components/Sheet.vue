<script setup lang="ts">
/* One map sheet: the land and the course of a trip up to the chosen day. */
import { computed } from 'vue';
import { land, leg } from '../lib/land';
import type { Trip } from '../site.config';

const props = defineProps<{ trip: Trip; days: number }>();
const ground = computed(() => land(props.trip.seed));
const stops = computed(() => props.trip.days);
</script>

<template>
  <svg class="sheet" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid meet" role="img" :aria-label="`Map of the trip ${trip.name}: ${stops.slice(0, days).map((day, index) => `day ${index + 1} ${day.name}`).join(', ')}`">
    <path d="M-1500-900h3600v2400h-3600z" fill="var(--open)" />
    <path :d="ground.woods" fill="var(--wood)" /><path :d="ground.thick" fill="var(--wood2)" />
    <path :d="ground.contours" fill="none" stroke="var(--contour)" stroke-width="1.5" /><path :d="ground.index" fill="none" stroke="var(--contour)" stroke-width="3" />
    <path :d="ground.river" fill="none" stroke="var(--water)" stroke-width="5" />
    <path :d="ground.water" fill="var(--water)" stroke="var(--path)" stroke-width="1.5" />
    <path :d="ground.paths" fill="none" stroke="var(--path)" stroke-width="2.2" stroke-dasharray="12 5" /><path :d="ground.rocks" fill="var(--path)" />
    <g fill="none" stroke="var(--course)" stroke-width="5">
      <path v-for="(day, index) in stops.slice(1)" :key="day.name" :d="leg(stops[index]!, day)" class="leg" :class="{ 'leg--off': index + 2 > days }" />
      <g v-for="(day, index) in stops" :key="day.name" class="leg" :class="{ 'leg--off': index + 1 > days }">
        <path v-if="index === 0" :d="`M${day.x} ${day.y - 25}l22 38h-44z`" /><circle v-else :cx="day.x" :cy="day.y" r="21" />
        <circle v-if="index === days - 1 && index > 0" :cx="day.x" :cy="day.y" r="13" />
      </g>
    </g>
    <g v-for="(day, index) in stops" :key="day.name" class="mark" :class="{ 'leg--off': index + 1 > days }">
      <text :x="day.x + 28" :y="day.y - 16">{{ index + 1 }}</text>
    </g>
  </svg>
</template>
