<script lang="ts">
  /* The four instruments, cut from circles, bars and blocks. */
  import type { Name } from '../site.config';

  let { what }: { what: Name } = $props();
</script>

<svg class="tool" viewBox="0 0 200 260" aria-hidden="true" fill="var(--ink)">
  {#if what === 'piano'}
    <path d="M14 40h172v180H14z" /><path d="M26 92h148v116H26z" fill="var(--paper)" />
    <path d="M62 92v116M99 92v116M137 92v116" stroke="var(--ink)" stroke-width="5" />
    <path d="M50 92h24v70H50zM126 92h24v70h-24z" /><circle cx="42" cy="66" r="10" fill="var(--paper)" /><path d="M66 60h108v12H66z" fill="var(--paper)" />
  {:else if what === 'guitar'}
    <g transform="rotate(14 100 130)">
      <path d="M90 6h20v130H90z" /><path d="M80 2h40v34H80z" /><circle cx="100" cy="128" r="44" /><circle cx="100" cy="192" r="60" />
      <circle cx="100" cy="150" r="21" fill="var(--paper)" /><path d="M72 206h56v11H72z" fill="var(--paper)" /><path d="M94 40v168M100 40v168M106 40v168" stroke="var(--paper)" stroke-width="2" />
    </g>
  {:else if what === 'violin'}
    <g transform="rotate(-12 100 130)">
      <path d="M92 20h16v110H92z" /><circle cx="100" cy="20" r="14" /><circle cx="100" cy="126" r="38" /><circle cx="100" cy="196" r="48" /><path d="M72 126h56v70H72z" />
      <circle cx="58" cy="160" r="16" fill="var(--band, var(--bg))" /><circle cx="142" cy="160" r="16" fill="var(--band, var(--bg))" />
      <path d="M82 146q-9 13 0 26t0 26M118 146q9 13 0 26t0 26" fill="none" stroke="var(--paper)" stroke-width="5" /><path d="M94 30v178M106 30v178" stroke="var(--paper)" stroke-width="2" />
    </g>
    <path d="M20 232L186 34" stroke="var(--ink)" stroke-width="7" />
  {:else}
    <g transform="rotate(24 100 130)">
      <path d="M91 8h18l5 42H86z" /><path d="M86 54h28v132H86z" /><path d="M86 190h28l24 56H62z" />
      <circle cx="100" cy="78" r="7" fill="var(--paper)" /><circle cx="100" cy="102" r="7" fill="var(--paper)" /><circle cx="100" cy="126" r="7" fill="var(--paper)" /><circle cx="100" cy="150" r="7" fill="var(--paper)" />
      <path d="M118 66h12v34h-12zM118 118h12v52h-12z" />
    </g>
  {/if}
</svg>
