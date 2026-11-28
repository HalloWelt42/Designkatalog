<script>
  // strukturblick/value-mark - Wertmarke (Vorgabe A13): kleine Werte als Marke. plain eingelassen in Mono (.vw-wert),
  // before und after als Vorher- und Nachher-Wert auf den Unterschiedsfarben, setting eine Einstellung mit Name und
  // fettem Mono-Wert (.ez-marke), variant eine Schreibweise mit Anzahl (.tb-variante), old durchgestrichen grau,
  // lost durchgestrichen auf Fehlerton (geht verloren). trailingSpace zeigt ein Leerzeichen am Ende als Warnkästchen.
  import { VALUE_MARKS } from './classes.js';

  /**
   * @type {{ variant?: 'plain' | 'before' | 'after' | 'setting' | 'variant' | 'old' | 'lost', value?: string | number,
   *   label?: string, count?: number, trailingSpace?: boolean, title?: string, class?: string, children?: import('svelte').Snippet }}
   */
  let { variant = 'plain', value, label, count, trailingSpace = false, title, class: className = '', children } = $props();

  const show = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE') : v);
</script>

<span data-el="strukturblick/value-mark" {title} class={[VALUE_MARKS[variant], className]}>
  {#if variant === 'setting'}
    {#if label}<span>{label}</span>{/if}<b class="font-sb-mono font-medium text-sb-text-1">{show(value)}</b>
  {:else}
    {#if children}{@render children()}{:else}{show(value)}{/if}{#if trailingSpace}<span
        class="ml-0.5 inline-block h-[1.1em] w-[0.55em] bg-sb-warn-weich align-middle shadow-[inset_0_-3px_0_var(--sb-warn)]"
        title="Leerzeichen am Ende"
      ></span>{/if}
    {#if count !== undefined}<span class="font-sb-mono text-sb-marke text-sb-text-3">{show(count)}</span>{/if}
  {/if}
</span>
