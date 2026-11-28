<script>
  // Echtes Beispielbild aus tools/demo-content (bildFuer, titelbild): füllt seinen Behälter (object-fit: cover),
  // lädt erst bei Bedarf und dekodiert im Hintergrund. Breite und Höhe stehen im Bild, damit nichts springt.
  // Ohne Bild (bild = null) zeichnet die Komponente nichts; der CSS-Ersatz des Aufrufers bleibt sichtbar.
  // bild.fokus (aus dem Bildplan) legt fest, welcher Bildpunkt beim Beschneiden sichtbar bleibt.
  /**
   * @type {{
   *   bild: { url: string, alt?: string, breite?: number, hoehe?: number, fokus?: string } | null | undefined,
   *   alt?: string,
   *   eager?: boolean,
   *   class?: string
   * }}
   */
  let { bild, alt, eager = false, class: className = '' } = $props();
</script>

{#if bild}
  <img
    src={bild.url}
    alt={alt ?? bild.alt ?? ''}
    width={bild.breite}
    height={bild.hoehe}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    style:object-position={bild.fokus}
    class={['bild', className]}
  />
{/if}

<style>
  /* eigene Regel statt Hilfsklassen: das Werkzeugpaket wird von keinem Design nach Klassen durchsucht */
  .bild {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>
