<script>
  // strukturblick/button, strukturblick/button-primary, strukturblick/button-danger, strukturblick/button-quiet - Knopf
  // der Vorgabe A2. Arten standard (erhaben auf Zweitfläche), primary (Akzent mit Lichthof), danger (Fehlerfläche für
  // endgültige Aktionen wie Entfernen, Ergänzung), quiet (still, ohne Fläche).
  // Größen sm (knapp, Tabellenzeile), md (Standard), lg (Telefon). Mit href ein Verweis, sonst ein button.
  // Symbol vorn (icon), hinten (iconRight, etwa chevron-down für Auswahlknöpfe), Zähler in Mono (count),
  // Abzeichen hinter dem Text (Snippet after). Lädt: Symbol wird zum Lader, Knopf gesperrt.
  // Gesperrt reagiert nicht auf Hover und Drücken. Breite nur mit block.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { BUTTON_BASE, BUTTON_VARIANTS, BUTTON_SIZES, BLOCK, DISABLED, FOCUS_RING } from './classes.js';

  /**
   * @type {{
   *   variant?: 'standard' | 'primary' | 'danger' | 'quiet', size?: 'sm' | 'md' | 'lg',
   *   href?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean, loading?: boolean, loadingLabel?: string,
   *   block?: boolean, icon?: string, iconRight?: string, count?: number | string,
   *   class?: string, children?: import('svelte').Snippet, after?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    variant = 'standard',
    size = 'md',
    href,
    type = 'button',
    disabled = false,
    loading = false,
    loadingLabel = 'Lädt',
    block = false,
    icon,
    iconRight,
    count,
    class: className = '',
    children,
    after,
    ...rest
  } = $props();

  const ids = {
    standard: 'strukturblick/button',
    primary: 'strukturblick/button-primary',
    danger: 'strukturblick/button-danger',
    quiet: 'strukturblick/button-quiet',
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
  class={[BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], FOCUS_RING, DISABLED, block && BLOCK, className]}
  {...rest}
>
  {#if loading}
    <Icon name="spinner" spin />
    <span class="sb-nur-vorleser">{loadingLabel}</span>
  {:else if icon}
    <Icon name={icon} />
  {/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} />{/if}
  {@render after?.()}
  {#if iconRight}<Icon name={iconRight} class="text-sb-text-3" />{/if}
</svelte:element>
