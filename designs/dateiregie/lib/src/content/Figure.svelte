<script>
  // dateiregie/figure - Abbildung (Vorgabe 4, ergänzt): Tafel mit dem Bild im Seitenverhältnis-Rahmen und der
  // Bildunterschrift als Nebentext darunter. Das Bild kommt über das Snippet cover (füllt den Rahmen);
  // ohne cover bleibt der Platzhalter des Rahmens sichtbar. Breite bestimmt der Aufrufer.
  import AspectRatio from '../layout/AspectRatio.svelte';
  import { SURFACE } from '../foundations/classes.js';

  /**
   * @type {{ caption?: string, source?: string, ratio?: 'video' | 'square' | 'photo' | 'portrait' | 'wide', bare?: boolean,
   *   class?: string, cover?: import('svelte').Snippet }}
   */
  let { caption, source, ratio = 'photo', bare = false, class: className = '', cover } = $props();
</script>

<figure data-el="dateiregie/figure" class={['m-0 grid min-w-0 content-start gap-2', !bare && [SURFACE.tafel, 'p-3'], className]}>
  <AspectRatio {ratio} {cover} />
  {#if caption || source}
    <figcaption class="dr-klein grid gap-0.5">
      {#if caption}<span>{caption}</span>{/if}
      {#if source}<span class="text-dr-marke text-dr-text-3">{source}</span>{/if}
    </figcaption>
  {/if}
</figure>
