<script>
  // strukturblick/spacer - leerer Abstand aus der Abstandsreihe (a1 bis a6), ohne Fläche und Linie.
  // Nur wo gap nicht reicht. grow schiebt in einer Zeile die folgenden Teile an den Rand.
  import { HEIGHT, WIDTH } from './classes.js';

  /** @type {{ size?: number, axis?: 'vertical' | 'horizontal', grow?: boolean }} */
  let { size = 3, axis = 'vertical', grow = false } = $props();
</script>

<span
  data-el="strukturblick/spacer"
  aria-hidden="true"
  class={['block shrink-0', grow ? 'flex-1' : axis === 'vertical' ? HEIGHT[size] : WIDTH[size]]}
></span>
