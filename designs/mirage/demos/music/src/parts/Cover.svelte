<script>
  // Titelbild eines Albums oder einer Liste ohne Bilddatei: Verlauf aus der Kennung, feiner Innenring.
  import { cover } from '../lib/theme.svelte.js';

  /** @type {{ seed: string, label?: string, class?: string }} */
  let { seed, label = '', class: className = '' } = $props();
</script>

<div
  data-el="mirage/music-cover"
  role={label ? 'img' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
  class={['relative shrink-0 overflow-hidden ring-1 ring-black/5 ring-inset dark:ring-white/10', className]}
  style:background={cover(seed)}
></div>
