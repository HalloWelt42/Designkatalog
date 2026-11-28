<script>
  // kiste/icon-button - Symbolknopf (B2, C2): quadratisch mit festen Maßen, Telefon 48 (klein 44), Rechner 34
  // (klein 28). variant standard (Papier weich, Rand --ki-papier-linie) oder bare (nackt, im Kopf). label ist Pflicht
  // und wird Beschriftung und title. pressed macht ihn zum Umschalter: an als Tintenfläche, mit brass als Messingfläche
  // (Gehirn-Schalter "die KI schlägt mit vor"). help färbt das Symbol --ki-hilfe. Nie volle Breite. onInk für
  // Tintenflächen wie beim Knopf (true still, 'flaeche' getönt; an als Papierfläche mit Tintensymbol).
  import Icon from '../foundations/Icon.svelte';
  import DisabledReason from './DisabledReason.svelte';
  import { ICON_BUTTON_CORE, ICON_BUTTON_SIZES, ICON_BUTTON_VARIANTS, ICON_BUTTON_ON, ICON_BUTTON_HELP, ICON_BUTTON_ON_INK, inkLook } from './classes.js';

  /**
   * @type {{
   *   label: string, icon: string, iconVariant?: 'solid' | 'regular', variant?: 'standard' | 'bare', size?: 'sm' | 'md',
   *   pressed?: boolean, brass?: boolean, help?: boolean, onInk?: boolean | 'flaeche', href?: string, type?: 'button' | 'submit' | 'reset',
   *   disabled?: boolean, reason?: string, loading?: boolean, class?: string, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    iconVariant = 'solid',
    variant = 'standard',
    size = 'md',
    pressed,
    brass = false,
    help = false,
    onInk = false,
    href,
    type = 'button',
    disabled = false,
    reason,
    loading = false,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const inactive = $derived(disabled || loading);
  const showReason = $derived(disabled && !!reason);
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el="kiste/icon-button"
  href={href && !inactive ? href : undefined}
  type={href ? undefined : type}
  disabled={href ? undefined : inactive}
  aria-disabled={href && inactive ? 'true' : undefined}
  aria-busy={loading ? 'true' : undefined}
  aria-pressed={pressed === undefined || href ? undefined : pressed}
  aria-label={label}
  aria-describedby={showReason ? `grund-${uid}` : undefined}
  title={showReason ? `${label}: ${reason}` : label}
  class={[
    ICON_BUTTON_CORE,
    ICON_BUTTON_SIZES[size],
    onInk ? inkLook(pressed, onInk, '', ICON_BUTTON_ON_INK) : pressed ? ICON_BUTTON_ON[brass ? 'brass' : 'ink'] : ICON_BUTTON_VARIANTS[variant],
    help && !pressed && !onInk && ICON_BUTTON_HELP,
    className,
  ]}
  {...rest}
>
  <Icon name={loading ? 'rotate' : icon} variant={loading ? 'solid' : iconVariant} spin={loading} />
</svelte:element>
{#if showReason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
