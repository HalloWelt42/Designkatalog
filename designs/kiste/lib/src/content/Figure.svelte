<script>
  // kiste/figure - Abbildung (Abschnitt 4): Bildrahmen wie .r-bild (Grund --ki-papier-tief, 1 px --ki-papier-linie,
  // Ecke 4, Bild eingepasst, nie beschnitten) mit Unterschrift darunter (klein, leise, Innenrand oben 8). Das Bild
  // kommt über das Snippet cover; ohne cover bleibt der Platzhalter. ratio photo (4:3), square, video (16:9), wide
  // (21:9). credit setzt die Herkunft in Mono rechts in die Unterschrift.
  import AspectRatio from '../layout/AspectRatio.svelte';

  /**
   * @type {{ caption?: string, credit?: string, ratio?: 'photo' | 'square' | 'video' | 'wide', class?: string,
   *   cover?: import('svelte').Snippet }}
   */
  let { caption, credit, ratio = 'photo', class: className = '', cover } = $props();
</script>

<figure data-el="kiste/figure" class={['m-0 grid min-w-0 gap-2', className]}>
  <AspectRatio {ratio} {cover} />
  {#if caption || credit}
    <figcaption class="flex flex-wrap items-baseline justify-between gap-x-3 text-ki-klein text-ki-tinte-leise">
      {#if caption}<span class="min-w-0 ki-umbruch">{caption}</span>{/if}
      {#if credit}<span class="font-ki-code text-ki-winzig tracking-[0.06em] uppercase">{credit}</span>{/if}
    </figcaption>
  {/if}
</figure>
