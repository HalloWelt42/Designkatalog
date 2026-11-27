<script>
  // mirage/icon-button-* - Knopf nur mit Symbol (Vorgabe B12 Rundtaste, B13 Glas-Abspielknopf, E4 Sichtbarkeits-Taste).
  // label ist Pflicht und wird zur zugänglichen Beschriftung. Eigenes SVG statt Font-Awesome-Name über children.
  import Icon from '../icons/Icon.svelte';
  import ButtonSpinner from './ButtonSpinner.svelte';
  import { ICON_BUTTON_VARIANTS, ICON_BUTTON_SIZES, FOCUS_RING, FOCUS_RING_DANGER, DISABLED } from './classes.js';

  /**
   * @type {{
   *   label: string, icon?: string, iconVariant?: 'solid' | 'regular',
   *   variant?: 'ghost' | 'soft' | 'solid' | 'danger' | 'glass', size?: 'sm' | 'md' | 'lg', shape?: 'square' | 'round',
   *   href?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean, loading?: boolean, pressed?: boolean,
   *   class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    iconVariant = 'solid',
    variant = 'ghost',
    size = 'md',
    shape = 'square',
    href,
    type = 'button',
    disabled = false,
    loading = false,
    // pressed: Umschaltknopf (aria-pressed) mit Akzentfarbe, z. B. Zufall, Wiederholen, Gefällt mir
    pressed,
    class: className = '',
    children,
    ...rest
  } = $props();

  const ids = {
    ghost: 'mirage/icon-button-ghost',
    soft: 'mirage/icon-button-soft',
    solid: 'mirage/icon-button-solid',
    danger: 'mirage/icon-button-danger',
    glass: 'mirage/icon-button-glass',
  };

  const s = $derived(ICON_BUTTON_SIZES[size]);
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
  aria-label={label}
  title={label}
  class={[
    // Tippfläche am Telefon mindestens 44 px, sichtbare Größe unverändert
    "relative inline-grid shrink-0 place-items-center transition pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5 pointer-coarse:after:content-['']",
    ICON_BUTTON_VARIANTS[variant],
    pressed && 'text-violet-600 dark:text-violet-300',
    s.box,
    shape === 'round' ? 'rounded-full' : s.radius,
    variant === 'danger' ? FOCUS_RING_DANGER : FOCUS_RING,
    DISABLED,
    className,
  ]}
  {...rest}
>
  {#if loading}
    <ButtonSpinner class="size-4" />
  {:else if children}
    {@render children()}
  {:else if icon}
    <Icon name={icon} variant={iconVariant} class={s.icon} />
  {/if}
</svelte:element>
