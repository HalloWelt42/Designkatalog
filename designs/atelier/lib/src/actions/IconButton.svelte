<script>
  // atelier/icon-button - Knopf nur mit Symbol (A2 .ikon): durchsichtig, Symbol --at-text-2, Überfahren und Fokus
  // --at-hover mit --at-text; gedrückt (pressed, .ikon.an) --at-wahl. Feste Maße je Ort: xs 18 x 18 (Dokumentreiter),
  // md 24 x 22 (Tafelfuß, Dialogkopf), tab 22 x 26 (Reiterzeile), bar 28 x 26 (Symbolleiste), lg 30 x 28 (Korrekturen);
  // variant klein ist der kleine Knopf nur mit Symbol (be-knopf ikon-nur, 22 x 20, Fläche und Rand). Nie volle Breite.
  // label ist Pflicht (Name für Vorleser und Hinweis), shortcut hängt das Kürzel an den Hinweis an.
  // Gesperrt mit reason: Kurzinfo mit dem Grund bei Überfahren und Fokus (F3). size fenster (26 x 20) und variant
  // fensterZu sind die Fensterknöpfe der Titelleiste (G1); Schließen am Fenster zeigt beim Überfahren die Gefahrfläche.
  // showTitle false lässt den title weg, wenn daneben schon eine Kurzinfo steht (sonst doppelt).
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { BUTTON_CORE, ICON_VARIANTS, ICON_SIZES, BUTTON_PRESSED, DISABLED } from './classes.js';

  /**
   * @type {{
   *   label: string, icon: string, iconVariant?: 'solid' | 'regular', shortcut?: string,
   *   variant?: 'still' | 'klein' | 'fensterZu', size?: 'xs' | 'md' | 'tab' | 'bar' | 'lg' | 'fenster', showTitle?: boolean,
   *   pressed?: boolean, href?: string, type?: 'button' | 'submit' | 'reset',
   *   disabled?: boolean, reason?: string, reasonShown?: boolean, loading?: boolean,
   *   onclick?: (event: MouseEvent) => void, class?: string, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    iconVariant = 'solid',
    shortcut,
    variant = 'still',
    size = 'md',
    showTitle = true,
    pressed,
    href,
    type = 'button',
    disabled = false,
    reason,
    reasonShown = false,
    loading = false,
    onclick,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled || loading, disabled ? reason : undefined, `grund-${uid}`));
  const sizeCls = $derived(variant === 'klein' ? ICON_SIZES.klein : ICON_SIZES[size]);
  const look = $derived(pressed ? [BUTTON_PRESSED, variant === 'klein' ? 'border-at-rand' : 'border-transparent'] : ICON_VARIANTS[variant]);
</script>

<!-- Mit Grund steht die Kurzinfo neben dem Knopf in einer Hülle, damit die Deckkraft der Sperre sie nicht trifft -->
{#if lock.reason}
  <span class={[TIP_ANCHOR, 'inline-flex']}>
    {@render knopf()}
    <Reason id={lock.id} text={lock.reason} shown={reasonShown} />
  </span>
{:else}
  {@render knopf()}
{/if}

{#snippet knopf()}
<svelte:element
  this={href ? 'a' : 'button'}
  data-el="atelier/icon-button"
  href={href && !lock.on ? href : undefined}
  role={href && lock.on ? 'link' : undefined}
  tabindex={href && lock.on ? 0 : undefined}
  type={href ? undefined : type}
  {...lock.attrs}
  aria-busy={loading ? 'true' : undefined}
  aria-pressed={pressed === undefined || href ? undefined : pressed}
  aria-label={label}
  title={showTitle ? (shortcut ? `${label} (${shortcut})` : label) : undefined}
  onclick={lock.guard(onclick)}
  class={[BUTTON_CORE, sizeCls, look, DISABLED, className]}
  {...rest}
>
  <Icon name={loading ? 'spinner' : icon} variant={loading ? 'solid' : iconVariant} spin={loading} />
</svelte:element>
{/snippet}
