<script>
  // atelier/spacer - leerer Abstand aus den festen Lücken (B5 .abstand 6 px, Vorgabe 4: 2, 4, 6, 12 px), ohne Fläche.
  // grow schiebt in einer Zeile die folgenden Teile an den Rand (B10 .luecke { flex: 1 0 0 }).
  import { HEIGHT, WIDTH } from './classes.js';

  /** @type {{ size?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12, axis?: 'vertical' | 'horizontal', grow?: boolean }} */
  let { size = 6, axis = 'vertical', grow = false } = $props();
</script>

<span
  data-el="atelier/spacer"
  aria-hidden="true"
  class={['block shrink-0', grow ? 'flex-[1_0_0]' : axis === 'vertical' ? HEIGHT[size] : WIDTH[size]]}
></span>
