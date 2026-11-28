<script>
  // dateiregie/sidebar - Seitenleiste (Vorgabe B3): Grund --dr-bereich, Linie rechts, Abschnitte mit Etikett und
  // 16 px Abstand (Stammordner, Ordner, Ablauf). Sie rollt für sich, die Seite rollt nie.
  // layout="band": Band oben (schmales Fenster oder große Schrift, 1.15): Abschnitte nebeneinander
  // (auto-fit, je mindestens 13rem), Linie unten statt rechts; darin entfällt der Pfad der Stammordner-Karte,
  // Schritte werden 36 px hoch und die Unterordner rollen ab 5rem. Die Breite (16.5rem) setzt die Schale.
  import { SIDEBAR, SIDEBAR_LAYOUT } from './classes.js';

  /** @type {{ layout?: 'column' | 'band', label?: string, class?: string, children: import('svelte').Snippet }} */
  let { layout = 'column', label = 'Ordner und Ablauf', class: className = '', children } = $props();
</script>

<aside
  data-el="dateiregie/sidebar"
  aria-label={label}
  data-band={layout === 'band' ? '' : undefined}
  class={[SIDEBAR, SIDEBAR_LAYOUT[layout], className]}
>
  {@render children()}
</aside>
