<script>
  // Titelbild eines Albums oder einer Liste: das echte Beispielbild zur Kennung, darunter als Ersatz (und während
  // des Ladens) der Verlauf aus der Kennung. Der feine Innenring liegt über dem Bild.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { cover } from '../lib/theme.svelte.js';

  /** @type {{ seed: string, label?: string, eager?: boolean, class?: string }} */
  let { seed, label = '', eager = false, class: className = '' } = $props();

  const bild = $derived(bildFuer(seed));
</script>

<div
  data-el="mirage/music-cover"
  role={label ? 'img' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
  class={['relative shrink-0 overflow-hidden', bild ? '' : 'ring-1 ring-black/5 ring-inset dark:ring-white/10', className]}
  style:background={cover(seed)}
>
  {#if bild}
    <Bild {bild} {eager} alt={label ? '' : undefined} class="absolute inset-0" />
    <span class="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-black/5 ring-inset dark:ring-white/10" aria-hidden="true"></span>
  {/if}
</div>
