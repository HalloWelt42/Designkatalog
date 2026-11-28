<script>
  // strukturblick/icon-button - Knopf nur mit Symbol, quadratisch mit festen Maßen (Vorgabe A2 nur-symbol,
  // .tb-kopf-knopf, .tb-feld-knopf). label ist Pflicht und wird Beschriftung und Hinweis.
  // Arten wie der Knopf; pressed macht ihn zum Umschalter (aria-pressed, eingelassen, Symbol im Akzent).
  // Größen xs (im Feld), sm (knapp), md (Standard), lg (Telefon 44 px). Nie volle Breite.
  import Icon from '../foundations/Icon.svelte';
  import {
    BUTTON_BASE,
    BUTTON_VARIANTS,
    BUTTON_PRESSED,
    ICON_BUTTON_BASE,
    ICON_BUTTON_SIZES,
    DISABLED,
    FOCUS_RING,
  } from './classes.js';

  /**
   * @type {{
   *   label: string, icon: string, iconVariant?: 'solid' | 'regular',
   *   variant?: 'standard' | 'primary' | 'quiet', size?: 'xs' | 'sm' | 'md' | 'lg',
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
  data-el="strukturblick/icon-button"
  href={href && !inactive ? href : undefined}
  type={href ? undefined : type}
  disabled={href ? undefined : inactive}
  aria-disabled={href && inactive ? 'true' : undefined}
  aria-busy={loading ? 'true' : undefined}
  aria-pressed={pressed === undefined || href ? undefined : pressed}
  aria-label={label}
  title={label}
  class={[BUTTON_BASE, ICON_BUTTON_BASE, pressed ? BUTTON_PRESSED : BUTTON_VARIANTS[variant], ICON_BUTTON_SIZES[size], FOCUS_RING, DISABLED, className]}
  {...rest}
>
  <Icon name={loading ? 'spinner' : icon} variant={loading ? 'solid' : iconVariant} spin={loading} />
</svelte:element>
