<script>
  // atelier/section - Abschnitt einer Tafel mit Tafeltitel (C1 .p-titel): Symbol und Wort 600, Lücke 6 px, Innenrand
  // 2 px oben, 4 px unten; rechts leise ein Zusatz (Rechenort, Snippet aside). line setzt die Abschnittslinie oben
  // (A11 .p-abschnitt). Ohne eigene Fläche.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ title: string, icon?: string, iconVariant?: 'solid' | 'regular', line?: boolean, id?: string, as?: string,
   *   class?: string, aside?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, icon, iconVariant = 'solid', line = false, id, as = 'section', class: className = '', aside, children } = $props();

  const uid = $props.id();
  const headingId = $derived(id ?? `abschnitt-${uid}`);
</script>

<svelte:element
  this={as}
  data-el="atelier/section"
  aria-labelledby={headingId}
  class={['grid min-w-0 content-start gap-at-l4', line && 'mt-at-l4 border-t border-at-rand-stark pt-at-l6', className]}
>
  <div class="flex min-w-0 flex-wrap items-center gap-at-l6 pt-at-l2 pb-at-l4">
    <h3 id={headingId} class="flex min-w-0 items-center gap-at-l6 text-at-basis font-semibold">
      {#if icon}<Icon name={icon} variant={iconVariant} />{/if}<span class="min-w-0">{title}</span>
    </h3>
    {#if aside}<span class="ml-auto inline-flex items-center gap-at-l4 text-at-status whitespace-nowrap text-at-text-3">{@render aside()}</span>{/if}
  </div>
  {@render children()}
</svelte:element>
