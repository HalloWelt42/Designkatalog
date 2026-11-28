<script>
  // dateiregie/nav-item - Eintrag (.eintrag, Vorgabe B5): Zeile aus Symbol, Name und Zusatz rechts, 36 px hoch
  // (lg 44 px am Telefon), Einrückung je Ebene 0,85rem (level). Ordnersymbole stehen in der Ordnerfarbe.
  // Aktuell (current, aria-current): weicher Akzent, Schrift Akzent 600, bleibt auch gesperrt voll deckend.
  // Hover --dr-flaeche-2, Fokus weicher Akzent ohne Ring. Mit href ein Verweis, sonst ein Knopf.
  // Lange Namen werden gekürzt (Titel trägt den vollen Namen), mit size="wrap" brechen sie um.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import {
    NAV_ITEM,
    NAV_ITEM_COLS,
    NAV_ITEM_SIZES,
    NAV_ITEM_IDLE,
    NAV_ITEM_CURRENT,
    NAV_ITEM_DISABLED,
  } from './classes.js';

  /**
   * @type {{
   *   label: string, icon?: string, iconVariant?: 'solid' | 'regular', trailingIcon?: string, count?: number | string,
   *   level?: number, current?: boolean | 'page' | 'step' | 'location' | 'true', disabled?: boolean, href?: string,
   *   size?: 'md' | 'lg' | 'wrap', title?: string, class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    iconVariant = 'solid',
    trailingIcon,
    count,
    level = 0,
    current = false,
    disabled = false,
    href,
    size = 'md',
    title,
    class: className = '',
    children,
    ...rest
  } = $props();

  const isCurrent = $derived(!!current);
  const ariaCurrent = $derived(current === true ? 'page' : current || undefined);
  const folder = $derived(icon === 'folder' || icon === 'folder-open');
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el="dateiregie/nav-item"
  href={href && !disabled ? href : undefined}
  type={href ? undefined : 'button'}
  disabled={href ? undefined : disabled}
  aria-disabled={href && disabled ? 'true' : undefined}
  aria-current={ariaCurrent}
  title={title ?? (size === 'wrap' ? undefined : label)}
  style:--dr-ebene={level || undefined}
  class={[
    NAV_ITEM,
    icon ? NAV_ITEM_COLS.icon : NAV_ITEM_COLS.plain,
    NAV_ITEM_SIZES[size],
    isCurrent ? NAV_ITEM_CURRENT : NAV_ITEM_IDLE,
    disabled && !isCurrent && NAV_ITEM_DISABLED,
    disabled && isCurrent && 'cursor-default',
    className,
  ]}
  {...rest}
>
  {#if icon}<Icon name={icon} variant={iconVariant} class={['text-center', folder && 'text-dr-ordner']} />{/if}
  <span class={size === 'wrap' ? 'min-w-0 dr-umbruch' : 'min-w-0 truncate'}>{label}</span>
  <span class="flex items-center gap-2 empty:hidden">
    {@render children?.()}
    {#if count !== undefined}<Counter value={count} tone={isCurrent ? 'inherit' : 'leise'} />{/if}
    {#if trailingIcon}<Icon name={trailingIcon} />{/if}
  </span>
</svelte:element>
