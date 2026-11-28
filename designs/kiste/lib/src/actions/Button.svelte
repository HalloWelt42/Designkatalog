<script>
  // kiste/button, kiste/button-primary, kiste/button-brass, kiste/button-quiet, kiste/button-danger - Knopf der
  // Vorgabe (B1, C1) in einer Fassung je Gerät über die Größenleiter: Telefon 48 hoch mit 16 px Schrift und
  // Druck-Schrumpf, Rechner 34 hoch mit 13 px und Hover. Arten standard (Papier, neutraler Rand), primary (Tinte),
  // brass (Messing), quiet (still), danger (Ochsenblut getönt, Rand neutral). Größen sm (klein), md, lg (Hauptknopf).
  // pressed macht ihn gedrückt (aria-pressed, Tintenfläche), loading zeigt fa-rotate und sperrt, href macht einen
  // Verweis. onInk für Tintenflächen (true: Meldung, Messingschrift ohne Rand, Fokus weichere Tinte; 'flaeche':
  // Auswahl- und Abspielleiste, getönte Fläche ohne Rand); gedrückt auf Tinte als Papierfläche. stacked stellt am
  // Telefon das Symbol über das Wort (Mengenknöpfe, 64 hoch), sonst eine Zeile wie der kleine Knopf. Gesperrt reagiert nicht; reason nennt den Grund sichtbar daneben (DisabledReason) und im title.
  // Fokus als Fläche, nie als Ring. Breite nur mit block.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import DisabledReason from './DisabledReason.svelte';
  import { BUTTON_CORE, BUTTON_VARIANTS, BUTTON_SIZES, BUTTON_STACKED, BUTTON_ICON, BLOCK, inkLook } from './classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'standard' | 'primary' | 'brass' | 'quiet' | 'danger', size?: 'sm' | 'md' | 'lg',
   *   pressed?: boolean, onInk?: boolean | 'flaeche', stacked?: boolean, href?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean, reason?: string,
   *   loading?: boolean, loadingLabel?: string, block?: boolean,
   *   icon?: string, iconVariant?: 'solid' | 'regular', iconRight?: string, count?: number | string,
   *   class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    variant = 'standard',
    size = 'md',
    pressed,
    onInk = false,
    stacked = false,
    href,
    type = 'button',
    disabled = false,
    reason,
    loading = false,
    loadingLabel = 'lädt',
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
    standard: 'kiste/button',
    primary: 'kiste/button-primary',
    brass: 'kiste/button-brass',
    quiet: 'kiste/button-quiet',
    danger: 'kiste/button-danger',
  };

  const uid = $props.id();
  const inactive = $derived(disabled || loading);
  const showReason = $derived(disabled && !!reason);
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
  aria-describedby={showReason ? `grund-${uid}` : undefined}
  title={showReason ? reason : undefined}
  class={[
    BUTTON_CORE,
    inkLook(pressed, onInk, BUTTON_VARIANTS[variant]),
    stacked ? BUTTON_STACKED : BUTTON_SIZES[size],
    block && BLOCK,
    className,
  ]}
  {...rest}
>
  {#if loading}
    <Icon name="rotate" spin class={BUTTON_ICON} />
    <span class={VISUALLY_HIDDEN}>{loadingLabel}</span>
  {:else if icon}
    <Icon name={icon} variant={iconVariant} class={BUTTON_ICON} />
  {/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} tone="pille" />{/if}
  {#if iconRight}<Icon name={iconRight} class={BUTTON_ICON} />{/if}
</svelte:element>
{#if showReason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
