<script>
  // kiste/nav-item - Eintrag der Navigation (.r-nav-eintrag, 3.2): Symbol in einer Spalte von 20, Name gekürzt, Zahl
  // in Mono rechts. Höhe aus der Größenleiter: Rechner 34, Tablet und Telefon 44. Hover eine Papierstufe tiefer, aktiv
  // (aria-current) als Tintenfläche 600, Fokus als Messingfläche (auf Tinte --ki-tinte-weich). collapsed zeigt nur
  // das Symbol (eingeklappte Leiste); die Zahl steht dann als kleine Marke oben rechts am Symbol (Tablet 5.3), Name und
  // Zahl bleiben im title und für Vorleser. level rückt ein (Inhaltsverzeichnis: 12 je Ebene). Mit href ein Verweis,
  // sonst eine Taste. Gesperrt reagiert nicht und nennt reason sichtbar darunter.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { VISUALLY_HIDDEN, TRUNCATE } from '../helpers/classes.js';
  import {
    NAV_ITEM,
    NAV_ITEM_COLS,
    NAV_ITEM_IDLE,
    NAV_ITEM_ACTIVE,
    NAV_ITEM_ICON,
    NAV_ITEM_ICON_IDLE,
    NAV_COUNT,
    NAV_COUNT_IDLE,
    NAV_ITEM_COLLAPSED,
    NAV_BADGE,
    NAV_BADGE_ON_INK,
  } from './classes.js';

  /**
   * @type {{
   *   label: string, icon?: string, iconVariant?: 'solid' | 'regular', count?: number | string, countLabel?: string,
   *   href?: string, active?: boolean, current?: 'page' | 'location' | 'step' | 'true', collapsed?: boolean, level?: number,
   *   disabled?: boolean, reason?: string, title?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    label,
    icon,
    iconVariant = 'solid',
    count,
    countLabel,
    href,
    active = false,
    current = 'page',
    collapsed = false,
    level = 0,
    disabled = false,
    reason,
    title,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const showReason = $derived(disabled && !!reason && !collapsed);
  const hasCount = $derived(count !== undefined && count !== null && count !== '' && count !== 0);
  const hint = $derived(
    title ?? (disabled && reason ? `${label}: ${reason}` : hasCount && countLabel ? `${label}: ${count} ${countLabel}` : collapsed ? label : undefined),
  );
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  data-el="kiste/nav-item"
  href={href && !disabled ? href : undefined}
  type={href ? undefined : 'button'}
  disabled={href ? undefined : disabled}
  aria-disabled={href && disabled ? 'true' : undefined}
  aria-current={active ? current : undefined}
  aria-describedby={showReason ? `grund-${uid}` : undefined}
  title={hint}
  style:padding-left={level && !collapsed ? `calc(0.75rem + ${level * 0.75}rem)` : undefined}
  class={[NAV_ITEM, collapsed ? NAV_ITEM_COLLAPSED : NAV_ITEM_COLS[icon ? 'icon' : 'text'], active ? NAV_ITEM_ACTIVE : NAV_ITEM_IDLE, className]}
  {...rest}
>
  {#if icon}
    <span class="relative">
      <Icon name={icon} variant={iconVariant} class={[NAV_ITEM_ICON, !active && NAV_ITEM_ICON_IDLE]} />
    </span>
  {/if}
  {#if collapsed}
    <span class={VISUALLY_HIDDEN}>{label}{#if hasCount}, {count} {countLabel ?? ''}{/if}</span>
    {#if hasCount}
      <span class={[NAV_BADGE, active && NAV_BADGE_ON_INK]} aria-hidden="true">{count}</span>
    {/if}
  {:else}
    <span class={TRUNCATE}>{label}</span>
    {#if hasCount}
      <Counter value={count} label={countLabel} class={[NAV_COUNT, !active && NAV_COUNT_IDLE]} />
    {/if}
  {/if}
</svelte:element>
{#if showReason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
