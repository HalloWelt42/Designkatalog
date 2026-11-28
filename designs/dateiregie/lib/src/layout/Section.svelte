<script>
  // dateiregie/section - Abschnitt mit Etikett als Titel (wie .tafel > .etikett und .seite section): Symbol und Wort
  // in 13 px, 600, Nebentext, kein Titel in Großschrift. Rechts optional Knöpfe. Ohne eigene Fläche.
  import Icon from '../foundations/Icon.svelte';
  import { LABEL } from '../foundations/classes.js';

  /**
   * @type {{ title: string, icon?: string, iconVariant?: 'solid' | 'regular', id?: string, as?: string, class?: string,
   *   actions?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, icon, iconVariant = 'solid', id, as = 'section', class: className = '', actions, children } = $props();

  const uid = $props.id();
  const headingId = $derived(id ?? `abschnitt-${uid}`);
</script>

<svelte:element this={as} data-el="dateiregie/section" aria-labelledby={headingId} class={['grid min-w-0 content-start gap-3', className]}>
  <div class="flex flex-wrap items-center justify-between gap-2">
    <h3 id={headingId} class={[LABEL, 'flex items-center gap-2']}>
      {#if icon}<Icon name={icon} variant={iconVariant} />{/if}{title}
    </h3>
    {#if actions}<div class="flex flex-wrap items-center gap-2">{@render actions()}</div>{/if}
  </div>
  {@render children()}
</svelte:element>
