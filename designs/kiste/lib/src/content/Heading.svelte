<script>
  // kiste/heading - Überschrift h1 bis h6 (1.6, 1.7): Titelschrift Fraunces mit Achsen SOFT 30, WONK 0, 400,
  // gesperrt -0,01em, Zeilenhöhe 1,15. Stufen nach der Größenleiter: h1 Seitentitel (32 / 36 / 38), h2 Abschnitt
  // (22 / 21, 500), h3 Monat und Kopf (18 / 17), h4 groß 600; h5 und h6 in der Textschrift 600. as trennt Gestalt und
  // Gliederung (etwa h2 im Aussehen von h3). Lange Titel brechen um.
  import { HEADING_LEVELS } from './classes.js';

  /** @type {{ level?: 1 | 2 | 3 | 4 | 5 | 6, look?: 1 | 2 | 3 | 4 | 5 | 6, id?: string, class?: string, children: import('svelte').Snippet }} */
  let { level = 2, look, id, class: className = '', children } = $props();
</script>

<svelte:element this={`h${level}`} data-el="kiste/heading" {id} class={['m-0 ki-umbruch', HEADING_LEVELS[look ?? level], className]}>
  {@render children()}
</svelte:element>
