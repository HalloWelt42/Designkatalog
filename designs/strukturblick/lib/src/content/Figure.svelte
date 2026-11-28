<script>
  // strukturblick/figure - Abbildung (Abschnitt 4, ergänzt): erhabene Karte mit dem Bild in einer eingelassenen Mulde
  // mit festem Seitenverhältnis, Unterschrift darunter klein in --text-3. Das Bild kommt über das Snippet cover
  // (füllt die Mulde), ohne cover bleibt der Platzhalter mit Symbol sichtbar.
  import AspectRatio from '../layout/AspectRatio.svelte';

  /**
   * @type {{ caption?: string, ratio?: 'video' | 'square' | 'photo' | 'portrait' | 'wide', label?: string, class?: string,
   *   cover?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { caption, ratio = 'video', label = 'Kein Bild', class: className = '', cover, children } = $props();
</script>

<figure data-el="strukturblick/figure" class={['m-0 flex h-full flex-col bg-sb-panel p-3 sb-erhaben', className]}>
  <AspectRatio {ratio} {label} {cover} />
  {#if caption || children}
    <figcaption class="mt-2 text-sb-klein text-sb-text-3">{#if children}{@render children()}{:else}{caption}{/if}</figcaption>
  {/if}
</figure>
