<script>
  // strukturblick/sidebar-item - Eintrag der Leiste (.eintrag): Symbol, Name (gekürzt), rechts Formatmarke, Anzahl
  // in Mono, Lampe oder eigene Marken (Snippet after). Gewählt ist er erhaben in der Panelfarbe, Schrift 600,
  // das Symbol leuchtet im Akzent (aria-current). Mit href ein Verweis, sonst ein Knopf; gesperrt 50 % ohne Hover.
  // size sm ist die Form des Inhaltsverzeichnisses (--sb-klein). In der schmalen Leiste nur das Symbol mittig.
  // wrap lässt den Namen umbrechen statt zu kürzen (große Schrift); Symbol und Marken bleiben senkrecht mittig.
  import Icon from '../foundations/Icon.svelte';
  import FormatBadge from '../display/FormatBadge.svelte';
  import Counter from '../display/Counter.svelte';
  import StatusDot from '../display/StatusDot.svelte';
  import { FOCUS_RING_INSET, WRAP_WORDS } from '../helpers/classes.js';
  import {
    ENTRY,
    ENTRY_HOVER,
    ENTRY_ACTIVE,
    ENTRY_SIZES,
    ENTRY_ICON,
    ENTRY_ICON_ACTIVE,
    ENTRY_DISABLED,
    NARROW_HIDE,
    NARROW_GONE,
    NARROW_CENTER,
  } from './classes.js';

  /**
   * @type {{
   *   label: string, icon?: string, href?: string, active?: boolean, disabled?: boolean, size?: 'md' | 'sm',
   *   format?: string, count?: number | string, countLabel?: string, dot?: 'good' | 'warn' | 'error' | 'idle', dotLabel?: string,
   *   current?: 'page' | 'location' | 'step' | 'true', indent?: number, wrap?: boolean, after?: import('svelte').Snippet,
   *   class?: string, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    href,
    active = false,
    disabled = false,
    size = 'md',
    format,
    count,
    countLabel,
    dot,
    dotLabel,
    current = 'page',
    indent = 0,
    wrap = false,
    after,
    class: className = '',
    ...rest
  } = $props();

  const hasRight = $derived(!!(format || count !== undefined || dot || after));
  // Einrückung je Ebene im Inhaltsverzeichnis: Ebene 1 beginnt unter dem Namen der Ebene 0 (Symbol 20 px plus Lücke)
  const indents = ['', 'pl-9', 'pl-12', 'pl-16'];
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el="strukturblick/sidebar-item"
  href={href && !disabled ? href : undefined}
  type={href ? undefined : 'button'}
  disabled={href ? undefined : disabled}
  aria-disabled={href && disabled ? 'true' : undefined}
  aria-current={active ? current : undefined}
  title={label}
  class={[
    ENTRY,
    ENTRY_SIZES[size],
    active ? ENTRY_ACTIVE : ENTRY_HOVER,
    ENTRY_DISABLED,
    FOCUS_RING_INSET,
    NARROW_CENTER,
    indents[Math.min(indent, indents.length - 1)],
    wrap && 'py-1',
    className,
  ]}
  {...rest}
>
  {#if icon}<Icon name={icon} class={active ? ENTRY_ICON_ACTIVE : ENTRY_ICON} />{/if}
  <span class={['min-w-0', wrap ? ['whitespace-normal', WRAP_WORDS] : 'truncate', icon && NARROW_HIDE]}>{label}</span>
  {#if hasRight}
    <span class={['ml-auto flex shrink-0 items-center gap-1 pl-2', NARROW_GONE]}>
      {#if format}<FormatBadge {format} />{/if}
      {#if count !== undefined}<Counter value={count} label={countLabel} />{/if}
      {#if dot}<StatusDot tone={dot} label={dotLabel} />{/if}
      {@render after?.()}
    </span>
  {/if}
</svelte:element>
