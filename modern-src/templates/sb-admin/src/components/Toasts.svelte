<script lang="ts">
  /* Short messages with a way back, read out by screen readers. */
  import { drop, toasts } from '../lib/store.svelte';
</script>

<div class="toasts" role="status">
  {#each toasts as toast (toast.id)}
    <p class="toast"><span>{toast.text}</span>
      {#if toast.undo}<button type="button" onclick={() => { toast.undo?.(); drop(toast.id); }}>Undo</button>{/if}
      <button type="button" aria-label="Close this message" onclick={() => drop(toast.id)}>Close</button>
    </p>
  {/each}
</div>
