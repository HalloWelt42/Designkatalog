<script>
  // strukturblick/heading - Überschriften (Abschnitt 4 headings): page Seitentitel (--seitentitel), title Tafeltitel
  // (--titel 600), section Zwischentitel in Akzent (Lexikon h2), sub tiefe Ebene (--gross 600).
  // level bestimmt das Element h1 bis h6, variant das Aussehen (Vorgabe je Stufe). icon setzt ein Akzentsymbol davor.
  import Icon from '../foundations/Icon.svelte';
  import { HEADING_VARIANTS } from './classes.js';

  /**
   * @type {{ level?: 1 | 2 | 3 | 4 | 5 | 6, variant?: 'page' | 'title' | 'section' | 'sub', icon?: string, id?: string,
   *   class?: string, children: import('svelte').Snippet, after?: import('svelte').Snippet }}
   */
  let { level = 2, variant, icon, id, class: className = '', children, after } = $props();

  const byLevel = { 1: 'page', 2: 'title', 3: 'section', 4: 'sub', 5: 'sub', 6: 'sub' };
  const look = $derived(variant ?? byLevel[level]);
</script>

<svelte:element
  this={`h${level}`}
  {id}
  data-el="strukturblick/heading"
  class={['m-0 flex flex-wrap items-center gap-x-3 gap-y-1', HEADING_VARIANTS[look], className]}
>
  {#if icon}<Icon name={icon} class="text-sb-akzent" />{/if}
  <span class="min-w-0">{@render children()}</span>
  {@render after?.()}
</svelte:element>
