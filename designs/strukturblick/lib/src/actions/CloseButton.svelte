<script>
  // strukturblick/close-button - Schließen mit fa-xmark. Als stiller Symbolknopf mit festen Maßen (Dialog, Fenster,
  // Band) oder inline im Träger (Reiter, Chip, offenes Werkzeug): füllt dessen Höhe, Schrift --sb-text-2.
  import Icon from '../foundations/Icon.svelte';
  import { BUTTON_BASE, BUTTON_VARIANTS, ICON_BUTTON_BASE, ICON_BUTTON_SIZES, CLOSE_INLINE, DISABLED, FOCUS_RING, FOCUS_RING_INSET } from './classes.js';

  /** @type {{ label?: string, size?: 'xs' | 'sm' | 'md' | 'lg' | 'inline', disabled?: boolean, class?: string, [key: string]: any }} */
  let { label = 'Schließen', size = 'md', disabled = false, class: className = '', ...rest } = $props();
</script>

<button
  type="button"
  data-el="strukturblick/close-button"
  aria-label={label}
  title={label}
  {disabled}
  class={[
    size === 'inline'
      ? [CLOSE_INLINE, FOCUS_RING_INSET]
      : [BUTTON_BASE, ICON_BUTTON_BASE, BUTTON_VARIANTS.quiet, ICON_BUTTON_SIZES[size], FOCUS_RING],
    DISABLED,
    className,
  ]}
  {...rest}
>
  <Icon name="xmark" />
</button>
