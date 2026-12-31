<script setup lang="ts">
/* The room to empty: press a thing in the drawing or in the list and it leaves. The cat does not. */
import { computed, onMounted, ref } from 'vue';
import { living, view } from '../lib/things';
import { money } from '../site.config';

const here = ref(living.map((thing) => thing.id));
const said = ref('Press a thing in the room.');
const gone = computed(() => living.filter((thing) => !here.value.includes(thing.id)));
const sold = computed(() => gone.value.reduce((sum, thing) => sum + (thing.sells ?? 0), 0));
const ready = ref(false);
const ours = living.filter((thing) => thing.keep).map((thing) => thing.id);
const isOurs = computed(() => here.value.length === ours.length && ours.every((id) => here.value.includes(id)));

const turn = (id: string) => {
  const thing = living.find((entry) => entry.id === id);
  if (!thing) return;
  if (thing.stays) {
    said.value = thing.stays;
    return;
  }
  if (here.value.includes(id)) {
    here.value = here.value.filter((entry) => entry !== id);
    said.value = `${thing.name}: ${thing.goes}${thing.sells ? `, ${money(thing.sells)} for you` : ''}.`.replace('..', '.');
  } else {
    here.value = [...here.value, id];
    said.value = `${thing.name} is back. We say nothing.`;
  }
};
const press = (event: MouseEvent) => {
  const target = (event.target as Element).closest('[data-thing]');
  if (target) turn(target.getAttribute('data-thing')!);
};
const all = () => {
  here.value = living.map((thing) => thing.id);
  said.value = 'Everything is back where it was.';
};
const show = () => {
  here.value = ours;
  said.value = 'A sofa, a light, a plant, a picture and a cat. That is a living room.';
};
onMounted(() => (ready.value = true));
</script>

<template>
  <div class="empty" :data-calm="here.length < 8">
    <div class="wrap empty__head">
      <h1>We take things away</h1>
      <p class="empty__count" role="status"><b>{{ here.length }}</b> things in this room</p>
    </div>
    <div class="empty__room">
      <svg class="room" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice" role="img" :aria-label="`A drawn living room with ${here.length} things. The list below does the same as pressing the drawing.`" @click="press">
        <path class="room__wall" d="M-600 0h2400v540H-600z" /><path class="room__floor" d="M-600 540h2400v180H-600z" /><path class="room__line" d="M-600 528h2400v12H-600z" />
        <g v-for="thing in living.slice(0, 1)" :key="thing.id" :data-thing="thing.id" :data-gone="!here.includes(thing.id)" v-html="thing.art" />
        <g v-html="view" />
        <g v-for="thing in living.slice(1)" :key="thing.id" :data-thing="thing.id" :data-gone="!here.includes(thing.id)" v-html="thing.art" />
      </svg>
    </div>
    <div class="wrap empty__desk">
      <p class="empty__said" aria-live="polite">{{ said }}</p>
      <div class="empty__do"><button type="button" class="btn" :disabled="isOurs" @click="show">What would you leave?</button><button v-if="gone.length" type="button" class="link" @click="all">Bring it all back</button></div>
      <fieldset class="empty__list"><legend>In the room</legend>
        <label v-for="thing in living" :key="thing.id"><input type="checkbox" :checked="here.includes(thing.id)" :aria-disabled="Boolean(thing.stays)" @click="thing.stays && $event.preventDefault()" @change="turn(thing.id)" @keydown.space="thing.stays && turn(thing.id)" /><span>{{ thing.name }}</span></label>
      </fieldset>
      <p v-if="sold" class="empty__sold"><b>{{ money(sold) }}</b> would come back to you. A guess, like all second-hand prices.</p>
    </div>
  </div>
</template>
