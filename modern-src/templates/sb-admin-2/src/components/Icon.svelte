<!-- One icon of lib/icons.ts for the working parts of the page. -->
<script lang="ts">
  import { icons, type IconName } from '../lib/icons';

  let { name, size = 20 }: { name: IconName; size?: number } = $props();
</script>

<svg class="icon" viewBox="0 0 20 20" width={size} height={size} aria-hidden="true"><path d={icons[name]}></path></svg>
