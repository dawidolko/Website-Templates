<!-- The state of an order: a sign and a word, never colour alone. -->
<script lang="ts">
  import { stepOf, type Status } from '../lib/data';
  import Icon from './Icon.svelte';

  let { status }: { status: Status } = $props();
</script>

<span class="state" data-state={status}><Icon name={stepOf[status].icon} size={16} />{stepOf[status].label}</span>
