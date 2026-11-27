<script>
  // mirage/spacer - Abstandshalter: leerer Block mit fester Stufe (0.25rem je Schritt), senkrecht oder waagrecht.
  // grow: füllt in Flex-Zeilen den Rest (schiebt Folgendes ans Ende).
  import { HEIGHT, WIDTH } from './classes.js';

  /** @type {{ size?: number, axis?: 'y' | 'x', grow?: boolean }} */
  let { size = 8, axis = 'y', grow = false } = $props();

  const cls = $derived(grow ? 'flex-1' : axis === 'y' ? HEIGHT[size] : WIDTH[size]);
</script>

<div data-el={grow ? 'mirage/spacer-grow' : 'mirage/spacer'} class={['shrink-0', cls]} aria-hidden="true"></div>
