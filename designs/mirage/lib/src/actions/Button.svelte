<script>
  // mirage/button-* - Knopf in allen Varianten der Vorlage (B1 bis B5, B12, B13, E5) plus Gefahr.
  // Mit href ein Verweis, sonst ein button. Lädt: Inhalt unsichtbar, Ladekreis mittig, Knopf gesperrt.
  // Pfeil (arrow) rückt beim Überfahren 4 px nach rechts wie in der Vorlage.
  import Icon from '../icons/Icon.svelte';
  import ArrowIcon from './ArrowIcon.svelte';
  import ButtonSpinner from './ButtonSpinner.svelte';
  import { BUTTON_VARIANTS, BUTTON_SIZES, TEXT_BUTTON_SIZES, FOCUS_RING, FOCUS_RING_DANGER, DISABLED } from './classes.js';

  /**
   * @typedef {'primary' | 'contrast' | 'secondary' | 'outline' | 'gradient' | 'accent' | 'lime' | 'orchid' | 'white' | 'glass' | 'ghost' | 'soft' | 'text' | 'danger' | 'danger-soft'} Variant
   * @type {{
   *   variant?: Variant, size?: 'sm' | 'md' | 'lg', shape?: 'rounded' | 'pill',
   *   href?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean, loading?: boolean,
   *   block?: boolean, icon?: string, iconRight?: string, arrow?: boolean,
   *   loadingLabel?: string, class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    variant = 'primary',
    size = 'md',
    shape = 'rounded',
    href,
    type = 'button',
    disabled = false,
    loading = false,
    block = false,
    icon,
    iconRight,
    arrow = false,
    loadingLabel = 'Lädt',
    class: className = '',
    children,
    ...rest
  } = $props();

  const ids = {
    primary: 'mirage/button-primary',
    contrast: 'mirage/button-contrast',
    secondary: 'mirage/button-secondary',
    outline: 'mirage/button-outline',
    gradient: 'mirage/button-gradient',
    accent: 'mirage/button-accent',
    lime: 'mirage/button-lime',
    orchid: 'mirage/button-orchid',
    white: 'mirage/button-white',
    glass: 'mirage/button-glass',
    ghost: 'mirage/button-ghost',
    soft: 'mirage/button-soft',
    text: 'mirage/button-text',
    danger: 'mirage/button-danger',
    'danger-soft': 'mirage/button-danger-soft',
  };

  const s = $derived(BUTTON_SIZES[size]);
  const isText = $derived(variant === 'text');
  const isDanger = $derived(variant === 'danger' || variant === 'danger-soft');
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
  class={[
    // Eine Zeile, solange der Behälter die ganze Beschriftung fasst (min-w-fit: nie schmaler als nötig, Nachbarn
    // geben zuerst nach); ist der Behälter schmaler, bricht die Beschriftung um statt über den Rand zu laufen
    'group relative inline-flex max-w-full min-w-fit items-center justify-center text-center font-medium transition duration-200 ease-in-out select-none',
    BUTTON_VARIANTS[variant],
    isText ? TEXT_BUTTON_SIZES[size] : s.box,
    isText ? 'rounded-md' : shape === 'pill' ? 'rounded-full' : s.radius,
    isDanger ? FOCUS_RING_DANGER : FOCUS_RING,
    DISABLED,
    block && 'w-full',
    className,
  ]}
  {...rest}
>
  <span class={['inline-flex items-center wrap-anywhere', s.gap, loading && 'opacity-0']}>
    {#if icon}<Icon name={icon} class={s.icon} />{/if}
    {@render children?.()}
    {#if iconRight}<Icon name={iconRight} class={s.icon} />{/if}
    {#if arrow}
      <span class="transition duration-300 will-change-transform motion-safe:group-hover:translate-x-1">
        <ArrowIcon class={s.arrow} />
      </span>
    {/if}
  </span>
  {#if loading}
    <span class="absolute inset-0 grid place-items-center">
      <ButtonSpinner class="size-4" />
      <span class="sr-only">{loadingLabel}</span>
    </span>
  {/if}
</svelte:element>
