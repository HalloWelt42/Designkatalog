<script>
  // atelier/alert - Hinweis (B13 .d-hinweis, C10 .ki-sammlung): Kasten mit 1 px Rand --at-rand und getönter Fläche,
  // Symbol 16 px links in der Farbe der Bedeutung, Titel 600 und Satz in --at-text-2, rechts wahlweise Knöpfe
  // (Snippet actions) und Schließen. Töne hinweis (--at-feld, neutral), info, gut, warn, gefahr und flieder (alles über
  // die Leitstelle). Der Rand bleibt neutral: getönt wird nur die Fläche. Gefahr und Warnung sind role alert, die übrigen
  // role status. compact nimmt Titel und Satz in eine Zeile.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { FEEDBACK_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'hinweis' | 'info' | 'gut' | 'warn' | 'gefahr' | 'flieder', title?: string, icon?: string,
   *   ondismiss?: () => void, dismissLabel?: string, compact?: boolean, class?: string,
   *   actions?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { tone = 'hinweis', title, icon, ondismiss, dismissLabel = 'Hinweis schließen', compact = false, class: className = '', actions, children } = $props();

  const t = $derived(FEEDBACK_TONES[tone]);
</script>

<div
  data-el="atelier/alert"
  role={tone === 'gefahr' || tone === 'warn' ? 'alert' : 'status'}
  class={['grid min-w-0 grid-cols-[calc(1rem*var(--at-faktor))_minmax(0,1fr)_auto] items-start gap-x-at-l8 border border-at-rand px-at-l8 py-at-l6', t.soft, className]}
>
  <Icon name={icon ?? t.icon} class={['mt-px text-at-zahl', t.iconCls]} label={title ? undefined : t.name} />
  <div class={['min-w-0 text-at-text-2', compact ? 'flex flex-wrap items-baseline gap-x-at-l6' : 'grid gap-at-l2']}>
    {#if title}<p class="font-semibold text-at-text">{title}</p>{/if}
    {#if children}<div class="min-w-0">{@render children()}</div>{/if}
    {#if actions && !compact}<div class="flex flex-wrap items-center gap-at-l6 pt-at-l4">{@render actions()}</div>{/if}
  </div>
  <div class="flex items-center gap-at-l4">
    {#if actions && compact}{@render actions()}{/if}
    {#if ondismiss}<CloseButton label={dismissLabel} size="xs" onclick={ondismiss} class="-my-at-l2" />{/if}
  </div>
</div>
