<script>
  // dateiregie/icon-button - Knopf nur mit Symbol (button.quadrat der Vorlage): quadratisch mit festen Maßen,
  // 28, 36 oder 44 px. label ist Pflicht und wird Beschriftung und Hinweis. Arten wie der Knopf;
  // pressed macht ihn zum Umschalter (aria-pressed, Akzentgrund). Nie volle Breite.
  import Icon from '../foundations/Icon.svelte';
  import { BUTTON_BASE, BUTTON_VARIANTS, BUTTON_PRESSED, SQUARE_SIZES, DISABLED } from './classes.js';

  /**
   * @type {{
   *   label: string, icon: string, iconVariant?: 'solid' | 'regular',
   *   variant?: 'standard' | 'primary' | 'quiet' | 'danger', size?: 'sm' | 'md' | 'lg',
   *   pressed?: boolean, href?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean, loading?: boolean,
   *   class?: string, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    iconVariant = 'solid',
    variant = 'standard',
    size = 'md',
    pressed,
    href,
    type = 'button',
    disabled = false,
    loading = false,
    class: className = '',
    ...rest
  } = $props();

  const inactive = $derived(disabled || loading);
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el="dateiregie/icon-button"
  href={href && !inactive ? href : undefined}
  type={href ? undefined : type}
  disabled={href ? undefined : inactive}
  aria-disabled={href && inactive ? 'true' : undefined}
  aria-busy={loading ? 'true' : undefined}
  aria-pressed={pressed === undefined || href ? undefined : pressed}
  aria-label={label}
  title={label}
  class={[BUTTON_BASE, pressed ? BUTTON_PRESSED : BUTTON_VARIANTS[variant], SQUARE_SIZES[size], DISABLED, className]}
  {...rest}
>
  <Icon name={loading ? 'spinner' : icon} variant={loading ? 'solid' : iconVariant} />
</svelte:element>
