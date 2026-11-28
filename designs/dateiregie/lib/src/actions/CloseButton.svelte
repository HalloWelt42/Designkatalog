<script>
  // dateiregie/close-button - Schließen. Als stiller Quadratknopf mit fa-xmark (Meldung: klein 28 px, Ersetzung
  // entfernen, Chip: 20 px) oder mit sichtbarem Wort als Standardknopf "Schließen" im Fensterkopf (G1).
  // Fokus als Flächenwechsel, nie als Ring. target wide (nur xs): Tippfläche 44 x 44 px bei grobem Zeiger und am
  // Telefon, unsichtbar über den Knopf gelegt (5.2), etwa im Chip.
  import Icon from '../foundations/Icon.svelte';
  import { BUTTON_BASE, BUTTON_VARIANTS, BUTTON_SIZES, SQUARE_SIZES, SQUARE_XS_WIDE, DISABLED } from './classes.js';

  /** @type {{ label?: string, showLabel?: boolean, size?: 'xs' | 'sm' | 'md' | 'lg', target?: 'normal' | 'wide', disabled?: boolean,
   *   class?: string, [key: string]: any }} */
  let { label = 'Schließen', showLabel = false, size = 'sm', target = 'normal', disabled = false, class: className = '', ...rest } = $props();

  const wordSize = $derived(size === 'xs' ? 'sm' : size);
  const squareSize = $derived(size === 'xs' && target === 'wide' ? SQUARE_XS_WIDE : SQUARE_SIZES[size]);
</script>

<button
  type="button"
  data-el="dateiregie/close-button"
  aria-label={showLabel ? undefined : label}
  title={showLabel ? undefined : label}
  {disabled}
  class={[
    BUTTON_BASE,
    showLabel ? [BUTTON_VARIANTS.standard, BUTTON_SIZES[wordSize]] : [BUTTON_VARIANTS.quiet, squareSize],
    DISABLED,
    className,
  ]}
  {...rest}
>
  {#if showLabel}{label}{:else}<Icon name="xmark" />{/if}
</button>
