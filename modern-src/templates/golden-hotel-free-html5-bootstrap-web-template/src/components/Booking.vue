<!--
  The booking calendar: choose a room, the first and the last day, then leave your details.
  Prices follow the seasons of site.config.ts. The days that are taken are made up. Nothing is sent.
-->
<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue';
import { site } from '../site.config';

const midnight = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const plus = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const key = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
const long = (date: Date) => date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

const today = midnight(new Date());
const last = plus(today, 365);
const roomId = ref(site.rooms[0].id);
const month = ref(new Date(today.getFullYear(), today.getMonth(), 1));
const start = ref<Date | null>(null);
const end = ref<Date | null>(null);
const focused = ref(plus(today, 1));
const guests = ref(2);
const step = ref<'dates' | 'details' | 'done'>('dates');
const said = ref('');
const heading = ref<HTMLElement | null>(null);
const grid = ref<HTMLElement | null>(null);
const details = reactive({ name: '', email: '', wish: '' });
const errors = reactive({ name: '', email: '' });

const room = computed(() => site.rooms.find((entry) => entry.id === roomId.value) ?? site.rooms[0]);
const priceOf = (date: Date) => Math.round(room.value.price * site.seasons[date.getMonth()]);
const taken = (date: Date) => (date.getDate() * 7 + date.getMonth() * 3 + room.value.id.length * 5) % 17 < 2;
const closed = (date: Date) => date < today || date > last || taken(date);

const months = computed(() =>
  [0, 1].map((offset) => {
    const first = new Date(month.value.getFullYear(), month.value.getMonth() + offset, 1);
    const blank = (first.getDay() + 6) % 7;
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [...Array(blank).fill(null), ...Array.from({ length: days }, (_, index) => plus(first, index))];
    while (cells.length % 7) cells.push(null);
    return { name: first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }), weeks: Array.from({ length: cells.length / 7 }, (_, row) => cells.slice(row * 7, row * 7 + 7)) };
  }),
);

const nights = computed(() => {
  if (!start.value || !end.value) return [];
  const list: Date[] = [];
  for (let day = start.value; day < end.value; day = plus(day, 1)) list.push(day);
  return list;
});
const total = computed(() => nights.value.reduce((sum, day) => sum + priceOf(day), 0));
const canGoBack = computed(() => month.value > today);

const clear = () => {
  start.value = null;
  end.value = null;
};

const choose = (date: Date) => {
  focused.value = date;
  if (!start.value || end.value || date <= start.value) {
    start.value = date;
    end.value = null;
    said.value = `Arrival ${long(date)}. Now choose the day you leave.`;
    return;
  }
  for (let day = start.value; day < date; day = plus(day, 1)) {
    if (taken(day)) {
      said.value = `The room is taken on ${long(day)}. Choose an earlier day to leave, or start again after it.`;
      return;
    }
  }
  end.value = date;
  said.value = `${nights.value.length} ${nights.value.length === 1 ? 'night' : 'nights'}, ${site.currency}${total.value} together.`;
};

const move = async (event: KeyboardEvent) => {
  const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, PageUp: -28, PageDown: 28 };
  const days = steps[event.key];
  if (!days) return;
  event.preventDefault();
  const direction = Math.sign(days);
  let next = plus(focused.value, days);
  while (closed(next) && next >= today && next <= last) next = plus(next, direction);
  if (next < today || next > last) return;
  focused.value = next;
  const shown = (next.getFullYear() - month.value.getFullYear()) * 12 + next.getMonth() - month.value.getMonth();
  if (shown < 0 || shown > 1) month.value = new Date(next.getFullYear(), next.getMonth(), 1);
  await nextTick();
  grid.value?.querySelector<HTMLButtonElement>(`[data-day="${key(next)}"]`)?.focus();
};

const go = (by: number) => {
  month.value = new Date(month.value.getFullYear(), month.value.getMonth() + by, 1);
  let day = month.value < today ? plus(today, 1) : month.value;
  while (closed(day) && day < last) day = plus(day, 1);
  focused.value = day;
};

const turn = async (to: 'dates' | 'details' | 'done') => {
  step.value = to;
  await nextTick();
  heading.value?.focus();
};

const finish = async () => {
  errors.name = details.name.trim() ? '' : 'Write the name for the booking.';
  errors.email = /^\S+@\S+\.\S+$/.test(details.email) ? '' : 'Write a full address, for example name@example.com.';
  if (errors.name || errors.email) {
    document.getElementById(errors.name ? 'b-name' : 'b-email')?.focus();
    return;
  }
  await turn('done');
};

onMounted(() => {
  const wanted = new URLSearchParams(location.search).get('room');
  if (site.rooms.some((entry) => entry.id === wanted)) roomId.value = wanted as string;
  while (closed(focused.value)) focused.value = plus(focused.value, 1);
});
</script>

<template>
  <div class="grid items-start gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
    <div>
      <template v-if="step === 'dates'">
        <h2 ref="heading" tabindex="-1" class="!text-3xl">Room and dates</h2>
        <div class="mt-5 flex flex-wrap gap-5">
          <div class="field w-60 max-w-full">
            <label for="b-room">Room</label>
            <span class="field__select">
              <select id="b-room" v-model="roomId" @change="clear(); guests = Math.min(guests, room.sleeps); said = 'Dates cleared for the new room.'">
                <option v-for="entry in site.rooms" :key="entry.id" :value="entry.id">{{ entry.name }}</option>
              </select>
            </span>
          </div>
          <div class="field w-32">
            <label for="b-guests">Guests</label>
            <span class="field__select">
              <select id="b-guests" v-model.number="guests"><option v-for="count in room.sleeps" :key="count" :value="count">{{ count }}</option></select>
            </span>
          </div>
        </div>
        <div class="mt-8 flex items-center justify-between gap-4">
          <button type="button" class="btn btn--line !min-h-11 !px-5" :disabled="!canGoBack" :class="{ 'opacity-40': !canGoBack }" @click="go(-1)">Earlier</button>
          <button type="button" class="btn btn--line !min-h-11 !px-5" @click="go(1)">Later</button>
        </div>
        <div ref="grid" class="mt-5 grid items-start gap-x-10 gap-y-8 md:grid-cols-2" @keydown="move">
          <table v-for="shown in months" :key="shown.name" class="cal">
            <caption class="pb-2 text-left font-sign text-2xl">{{ shown.name }}</caption>
            <thead><tr><th v-for="day in ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']" :key="day" scope="col"><abbr :title="day" class="no-underline">{{ day.slice(0, 2) }}</abbr></th></tr></thead>
            <tbody>
              <tr v-for="(week, row) in shown.weeks" :key="row">
                <td v-for="(day, column) in week" :key="column">
                  <button
                    v-if="day" type="button" :data-day="key(day)" :disabled="closed(day)" :tabindex="key(day) === key(focused) ? 0 : -1"
                    :data-in="start && end && day > start && day < end ? '' : undefined"
                    :data-end="(start && key(day) === key(start)) || (end && key(day) === key(end)) ? '' : undefined"
                    :aria-pressed="Boolean((start && key(day) === key(start)) || (end && key(day) === key(end)))"
                    @click="choose(day)"
                  ><span>{{ day.getDate() }}<span class="sr-only">{{ ` ${day.toLocaleDateString('en-GB', { month: 'long' })}, ${day.toLocaleDateString('en-GB', { weekday: 'long' })}, ${closed(day) ? 'not free' : ''}` }}</span></span><small v-if="!closed(day)">{{ priceOf(day) }}<span class="sr-only"> euro</span></small></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-5 text-muted">Arrow keys move between days, Page Up and Page Down by four weeks. Striped days are taken (sample data).</p>
      </template>

      <form v-else-if="step === 'details'" class="form max-w-xl" novalidate @submit.prevent="finish">
        <h2 ref="heading" tabindex="-1" class="!text-3xl">Who is coming?</h2>
        <div class="field"><label for="b-name">Name</label><input id="b-name" v-model="details.name" autocomplete="name" required :aria-invalid="Boolean(errors.name)" aria-describedby="b-name-error" /><p id="b-name-error" class="field__error">{{ errors.name }}</p></div>
        <div class="field"><label for="b-email">Email</label><input id="b-email" v-model="details.email" type="email" autocomplete="email" required :aria-invalid="Boolean(errors.email)" aria-describedby="b-email-error" /><p id="b-email-error" class="field__error">{{ errors.email }}</p></div>
        <div class="field"><label for="b-wish">Anything we can prepare <span class="field__optional">(optional)</span></label><textarea id="b-wish" v-model="details.wish" rows="4"></textarea></div>
        <div class="form__end"><button class="btn" type="submit">Finish the booking</button><button class="btn btn--line" type="button" @click="turn('dates')">Change the dates</button></div>
        <p class="form__note">This is a template: nothing is sent and nothing is stored.</p>
      </form>

      <div v-else>
        <h2 ref="heading" tabindex="-1">That would be it, {{ details.name }}</h2>
        <p class="mt-5 max-w-lg text-lg">All steps work, but no booking was made and nothing was sent: this is a template. Connect your booking system in <code>Booking.vue</code>.</p>
        <button type="button" class="btn mt-7" @click="clear(); turn('dates')">Start again</button>
      </div>
    </div>

    <aside class="bg-surface lg:sticky lg:top-6" aria-label="Your stay">
      <div class="stripes" aria-hidden="true"></div>
      <div class="p-7">
        <h2 class="!text-3xl">{{ room.name }}</h2>
        <p class="mt-1 text-muted">{{ room.beds }}, {{ room.size }} m²</p>
        <dl class="mt-5">
          <div class="flex justify-between gap-4 border-t border-line py-3"><dt>Arrive</dt><dd class="text-right font-semibold">{{ start ? long(start) : 'Choose a day' }}</dd></div>
          <div class="flex justify-between gap-4 border-t border-line py-3"><dt>Leave</dt><dd class="text-right font-semibold">{{ end ? long(end) : start ? 'Choose a day' : 'Then the last day' }}</dd></div>
          <div class="flex justify-between gap-4 border-t border-line py-3"><dt>Guests</dt><dd class="font-semibold">{{ guests }}</dd></div>
          <div v-if="nights.length" class="flex items-baseline justify-between gap-4 border-t border-line py-3"><dt>{{ nights.length }} {{ nights.length === 1 ? 'night' : 'nights' }}</dt><dd class="font-sign text-4xl tabular-nums">{{ site.currency }}{{ total }}</dd></div>
        </dl>
        <p role="status" class="min-h-12 pt-2">{{ said }}</p>
        <button v-if="step === 'dates'" type="button" class="btn mt-3 w-full disabled:opacity-50" :disabled="!nights.length" @click="turn('details')">Go on to your details</button>
      </div>
    </aside>
  </div>
</template>
