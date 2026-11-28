<script>
  // Lebende Vorschau einer Demo: die echte Seite in Größe des ersten Geräts ihres Bereichs, verkleinert auf die Kachel.
  // Lädt erst, wenn die Kachel sichtbar wird, und nimmt keine Eingaben an (die Kachel ist der Verweis).
  /** @type {{ src: string, title: string, width?: number, height?: number }} */
  let { src, title, width = 1440, height = 900 } = $props();

  let boxWidth = $state(0);
  const scale = $derived(boxWidth ? boxWidth / width : 0.25);
</script>

<div class="preview" bind:clientWidth={boxWidth} style:aspect-ratio="{width} / {height}">
  <iframe
    {src}
    {title}
    loading="lazy"
    tabindex="-1"
    aria-hidden="true"
    style:width="{width}px"
    style:height="{height}px"
    style:transform="scale({scale})"
  ></iframe>
</div>

<style>
  .preview {
    position: relative;
    overflow: hidden;
    background: var(--surface-2);
  }
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    border: 0;
    transform-origin: top left;
    pointer-events: none;
  }
</style>
