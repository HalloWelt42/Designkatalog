<script>
  // dateiregie/button, dateiregie/button-primary, dateiregie/button-quiet, dateiregie/button-danger - Knopf der
  // Vorgabe A1. Arten standard (--dr-flaeche-2 mit Rand), primary (Petrol-Akzent), quiet (still, durchsichtig),
  // danger (Gefahr für Löschen, Festlegung 7.3), dangerSolid (volle Gefahrfläche für Endgültig löschen), header
  // (Kopfknopf: randlos, linksbündig, 500) und status (Kopfknopf mit neutralem Rand für den Zustand). Größen sm (28 px), md (36 px), lg (44 px), square quadratisch.
  // pressed macht ihn gedrückt (aria-pressed), loading zeigt fa-spinner still und sperrt, href macht einen Verweis.
  // Symbol vorn (icon), hinten (iconRight, etwa der Pfeil vorwärts), Zähler in Chakra Petch (count).
  // Fokus als Flächenwechsel, nie als Ring. Gesperrt reagiert nicht auf Hover. Breite nur mit block.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { BUTTON_CORE, BUTTON_LAYOUT, BUTTON_VARIANTS, BUTTON_PRESSED, BUTTON_SIZES, SQUARE_SIZES, BLOCK, DISABLED } from './classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'standard' | 'primary' | 'quiet' | 'danger' | 'dangerSolid' | 'header' | 'status', size?: 'sm' | 'md' | 'lg', square?: boolean,
   *   pressed?: boolean, href?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean,
   *   loading?: boolean, loadingLabel?: string, block?: boolean,
   *   icon?: string, iconVariant?: 'solid' | 'regular', iconRight?: string, count?: number | string,
   *   class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    variant = 'standard',
    size = 'md',
    square = false,
    pressed,
    href,
    type = 'button',
    disabled = false,
    loading = false,
    loadingLabel = 'Lädt',
    block = false,
    icon,
    iconVariant = 'solid',
    iconRight,
    count,
    class: className = '',
    children,
    ...rest
  } = $props();

  const ids = {
    standard: 'dateiregie/button',
    primary: 'dateiregie/button-primary',
    quiet: 'dateiregie/button-quiet',
    danger: 'dateiregie/button-danger',
    dangerSolid: 'dateiregie/button-danger-solid',
    header: 'dateiregie/button-header',
    status: 'dateiregie/button-status',
  };

  const inactive = $derived(disabled || loading);
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el={ids[variant]}
  href={href && !inactive ? href : undefined}
  type={href ? undefined : type}
  disabled={href ? undefined : inactive}
  aria-disabled={href && inactive ? 'true' : undefined}
  aria-busy={loading ? 'true' : undefined}
  aria-pressed={pressed === undefined || href ? undefined : pressed}
  class={[
    BUTTON_CORE,
    BUTTON_LAYOUT[variant],
    pressed ? BUTTON_PRESSED : BUTTON_VARIANTS[variant],
    square ? SQUARE_SIZES[size] : BUTTON_SIZES[size],
    DISABLED,
    block && !square && BLOCK,
    className,
  ]}
  {...rest}
>
  {#if loading}
    <Icon name="spinner" />
    <span class={VISUALLY_HIDDEN}>{loadingLabel}</span>
  {:else if icon}
    <Icon name={icon} variant={iconVariant} />
  {/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} />{/if}
  {#if iconRight}<Icon name={iconRight} />{/if}
</svelte:element>
