<script>
  // atelier/button, atelier/button-primary, atelier/button-quiet, atelier/button-danger, atelier/button-danger-solid -
  // Knopf der Werkbank (A1 knopf-w, A3 be-knopf, G3 Gefahr). Arten standard (--at-flaeche, Rand --at-rand-stark),
  // primary (Hauptknopf in Akzentfläche, höchstens einer je Leiste), quiet (still), danger (Gefahr weich) und
  // dangerSolid (Gefahr voll, nur für endgültiges Löschen). Größen md (22 px) und sm (kleiner Knopf, 20 px, ohne Ecke).
  // pressed macht ihn gedrückt (aria-pressed, --at-wahl, 600), loading zeigt fa-spinner und sperrt, href macht einen
  // Verweis. Symbol vorn (icon) oder hinten (iconRight), Zahl in Chakra Petch (count).
  // Gesperrt: aria-disabled, Deckkraft 0,45, kein Überfahren, Klick ohne Wirkung; reason nennt den Grund als Kurzinfo
  // bei Überfahren und Fokus (F3). Fokus als Flächenwechsel, nie als Ring. Breite nur mit block.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { VISUALLY_HIDDEN, TIP_ANCHOR } from '../helpers/classes.js';
  import {
    BUTTON_CORE,
    BUTTON_VARIANTS,
    BUTTON_SMALL_STANDARD,
    BUTTON_PRESSED,
    PRESSED_BORDER,
    BUTTON_SIZES,
    BLOCK,
    DISABLED,
  } from './classes.js';

  /**
   * @type {{
   *   variant?: 'standard' | 'primary' | 'quiet' | 'danger' | 'dangerSolid', size?: 'md' | 'sm',
   *   pressed?: boolean, href?: string, type?: 'button' | 'submit' | 'reset',
   *   disabled?: boolean, reason?: string, reasonShown?: boolean,
   *   loading?: boolean, loadingLabel?: string, block?: boolean,
   *   icon?: string, iconVariant?: 'solid' | 'regular', iconRight?: string, count?: number | string,
   *   onclick?: (event: MouseEvent) => void, class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    variant = 'standard',
    size = 'md',
    pressed,
    href,
    type = 'button',
    disabled = false,
    reason,
    reasonShown = false,
    loading = false,
    loadingLabel = 'Läuft',
    block = false,
    icon,
    iconVariant = 'solid',
    iconRight,
    count,
    onclick,
    class: className = '',
    children,
    ...rest
  } = $props();

  const ids = {
    standard: 'atelier/button',
    primary: 'atelier/button-primary',
    quiet: 'atelier/button-quiet',
    danger: 'atelier/button-danger',
    dangerSolid: 'atelier/button-danger-solid',
  };

  const uid = $props.id();
  const lock = $derived(sperre(disabled || loading, disabled ? reason : undefined, `grund-${uid}`));
  const look = $derived(
    pressed ? [BUTTON_PRESSED, PRESSED_BORDER[size]] : size === 'sm' && variant === 'standard' ? BUTTON_SMALL_STANDARD : BUTTON_VARIANTS[variant],
  );
</script>

<!-- Mit Grund steht die Kurzinfo neben dem Knopf in einer Hülle, damit die Deckkraft der Sperre sie nicht trifft -->
{#if lock.reason}
  <span class={[TIP_ANCHOR, 'inline-flex', block && BLOCK]}>
    {@render knopf()}
    <Reason id={lock.id} text={lock.reason} shown={reasonShown} />
  </span>
{:else}
  {@render knopf()}
{/if}

{#snippet knopf()}
<svelte:element
  this={href ? 'a' : 'button'}
  data-el={ids[variant]}
  href={href && !lock.on ? href : undefined}
  role={href && lock.on ? 'link' : undefined}
  tabindex={href && lock.on ? 0 : undefined}
  type={href ? undefined : type}
  {...lock.attrs}
  aria-busy={loading ? 'true' : undefined}
  aria-pressed={pressed === undefined || href ? undefined : pressed}
  onclick={lock.guard(onclick)}
  class={[BUTTON_CORE, BUTTON_SIZES[size], look, DISABLED, block && BLOCK, className]}
  {...rest}
>
  {#if loading}
    <Icon name="spinner" spin />
    <span class={VISUALLY_HIDDEN}>{loadingLabel}</span>
  {:else if icon}
    <Icon name={icon} variant={iconVariant} />
  {/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} tone="leise" />{/if}
  {#if iconRight}<Icon name={iconRight} />{/if}
</svelte:element>
{/snippet}
