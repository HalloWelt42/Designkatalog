<script>
  // kiste/spacer - leerer Abstand aus der Abstandsreihe a1 bis a9 (Abschnitt 4: div.ki-abstand), ohne Fläche und Linie.
  // Nur wo gap nicht reicht. grow füllt in einer Zeile den Rest (.h-luecke, .r-luecke).
  import { HEIGHT, WIDTH } from './classes.js';

  /** @type {{ size?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, axis?: 'vertical' | 'horizontal', grow?: boolean }} */
  let { size = 4, axis = 'vertical', grow = false } = $props();
</script>

<span
  data-el="kiste/spacer"
  aria-hidden="true"
  class={['block shrink-0', grow ? 'flex-1' : axis === 'vertical' ? HEIGHT[size] : WIDTH[size]]}
></span>
