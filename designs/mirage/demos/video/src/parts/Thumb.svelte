<script>
  // Vorschaubild im Verhältnis 16:9: das echte Beispielbild zur Kennung (Verlauf aus der Kennung als Ersatz), unten ein leichter Schatten,
  // rechts unten die Laufzeit, optional der Fortschritt als Linie am unteren Rand.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { cover } from '../lib/theme.svelte.js';

  /** @type {{ seed: string, badge?: string, ratio?: number, class?: string, children?: import('svelte').Snippet }} */
  let { seed, badge = '', ratio = 0, class: className = '', children } = $props();

  const bild = $derived(bildFuer(seed));
</script>

<div data-el="mirage/video-thumb" class={['relative aspect-video overflow-hidden ring-1 ring-black/5 ring-inset dark:ring-white/10', className]} style:background={cover(seed)}>
  {#if bild}<div class="absolute inset-0" aria-hidden="true"><Bild {bild} /></div>{/if}
  <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true"></div>
  {@render children?.()}
  {#if badge}
    <span class="absolute right-2 bottom-2.5 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium text-white tabular-nums backdrop-blur-sm">{badge}</span>
  {/if}
  {#if ratio > 0}
    <div class="absolute inset-x-0 bottom-0 h-1 bg-white/30" aria-hidden="true">
      <div class="h-full bg-violet-400" style:width="{Math.min(100, ratio * 100)}%"></div>
    </div>
  {/if}
</div>
