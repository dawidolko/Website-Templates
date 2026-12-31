<!-- Short messages in the corner, read out by screen readers, with a way back where there is one. -->
<script lang="ts">
  import { drop, toasts } from '../lib/store.svelte';
  import Icon from './Icon.svelte';
</script>

<div class="toasts" role="status">
  {#each toasts as toast (toast.id)}
    <p class="toast">
      <span>{toast.text}</span>
      {#if toast.undo}<button type="button" onclick={() => { toast.undo?.(); drop(toast.id); }}>Undo</button>{/if}
      <button type="button" aria-label="Close the message" onclick={() => drop(toast.id)}><Icon name="close" size={16} /></button>
    </p>
  {/each}
</div>
