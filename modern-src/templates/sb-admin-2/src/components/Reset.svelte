<!-- Puts the sample data back after a question. -->
<script lang="ts">
  import { load, reset } from '../lib/store.svelte';
  import { onMount } from 'svelte';

  onMount(load);
  let box: HTMLDialogElement;
</script>

<p class="max-w-prose">Counts and order states you change stay in this browser tab until it is closed.</p>
<button type="button" class="btn mt-4" data-quiet onclick={() => box.showModal()}>Put the sample data back</button>
<dialog class="ask" bind:this={box} aria-labelledby="ask-title">
  <h2 id="ask-title">Put the sample data back?</h2>
  <p>Your changes to counts, orders and the shopping list go away.</p>
  <div class="flex flex-wrap gap-3"><button type="button" class="btn" onclick={() => { reset(); box.close(); }}>Put it back</button><button type="button" class="btn" data-quiet onclick={() => box.close()}>Keep my changes</button></div>
</dialog>
