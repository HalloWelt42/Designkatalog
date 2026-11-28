<script>
  // atelier/figure - Abbildung (Vorgabe 4 figure): das Bild in der Art der Leinwand (Schachbrett 16 px dahinter, Schatten
  // der Leinwand) oder im Rahmen der Tafel (variant rahmen: 1 px Linie wie das Navigator-Bild), im festen
  // Seitenverhältnis; das Bild kommt über das Snippet cover und füllt die Fläche, ohne cover bleibt ein Platzhalter.
  // Darunter die Unterschrift 11,5 px leise, rechts wahlweise das Maß in Chakra Petch (meta, bricht nie um).
  import Icon from '../foundations/Icon.svelte';
  import { CHECKERBOARD } from './classes.js';

  /**
   * @type {{ caption?: string, meta?: string, ratio?: 'leinwand' | 'video' | 'karte' | 'quadrat', variant?: 'leinwand' | 'rahmen',
   *   class?: string, cover?: import('svelte').Snippet }}
   */
  let { caption, meta, ratio = 'leinwand', variant = 'leinwand', class: className = '', cover } = $props();

  const ratios = { leinwand: 'aspect-[1200/630]', video: 'aspect-video', karte: 'aspect-[16/10]', quadrat: 'aspect-square' };
  const frames = { leinwand: `${CHECKERBOARD} shadow-at-leinwand`, rahmen: 'border border-at-rand bg-at-feld' };
</script>

<figure data-el="atelier/figure" class={['m-0 grid min-w-0 gap-at-l6', className]}>
  <div class={['relative w-full overflow-hidden', ratios[ratio], frames[variant]]}>
    {#if cover}
      <div class="absolute inset-0 [&_img]:size-full [&_img]:object-cover">{@render cover()}</div>
    {:else}
      <span class="absolute inset-0 grid place-items-center bg-at-feld text-at-status text-at-text-3">
        <span class="flex flex-col items-center gap-at-l4"><Icon name="image" class="text-[calc(1.375rem*var(--at-faktor))]" />Kein Bild</span>
      </span>
    {/if}
  </div>
  {#if caption || meta}
    <figcaption class="flex min-w-0 flex-wrap items-baseline gap-x-at-l8 text-at-status text-at-text-3">
      {#if caption}<span class="min-w-0 flex-1 at-umbruch">{caption}</span>{/if}
      {#if meta}<span class="font-at-zahl whitespace-nowrap">{meta}</span>{/if}
    </figcaption>
  {/if}
</figure>
