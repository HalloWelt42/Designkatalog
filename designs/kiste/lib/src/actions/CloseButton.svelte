<script>
  // kiste/close-button - Schließen mit fa-xmark: nackter Symbolknopf im Blatt-, Fenster- und Meldungskopf (sm, md wie
  // der Symbolknopf) oder winzig (xs: Kreis 16 px in der Pille, Tippfläche 44 x 44 bei grobem Zeiger und am Telefon).
  // onInk für die Tintenfläche der Meldung: Symbol in Papierschrift, Hover und Fokus --ki-tinte-weich.
  import Icon from '../foundations/Icon.svelte';
  import { ICON_BUTTON_CORE, ICON_BUTTON_SIZES, ICON_BUTTON_VARIANTS, CLOSE_XS } from './classes.js';

  /** @type {{ label?: string, size?: 'xs' | 'sm' | 'md', onInk?: boolean, disabled?: boolean, class?: string, [key: string]: any }} */
  let { label = 'Schließen', size = 'md', onInk = false, disabled = false, class: className = '', ...rest } = $props();

  const ON_INK =
    'border-transparent bg-transparent text-ki-auf-tinte hover:not-disabled:bg-ki-tinte-weich focus-visible:bg-ki-tinte-weich focus-visible:text-ki-auf-tinte';
</script>

<button
  type="button"
  data-el="kiste/close-button"
  aria-label={label}
  title={label}
  {disabled}
  class={[
    size === 'xs' ? CLOSE_XS : [ICON_BUTTON_CORE, ICON_BUTTON_SIZES[size], onInk ? ON_INK : ICON_BUTTON_VARIANTS.bare],
    className,
  ]}
  {...rest}
>
  <Icon name="xmark" />
</button>
