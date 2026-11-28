<script>
  // strukturblick/section - Abschnitt mit Etikett als Titel (wie .vw-abschnitt, .br-abschnitt-titel), rechts optional
  // Knöpfe oder ein Zähler. Ohne eigene Fläche; steht in Tafeln, Seiten und Leisten.
  import { LABEL } from '../foundations/classes.js';

  /**
   * @type {{ title: string, id?: string, gap?: 'sm' | 'md', as?: string, class?: string,
   *   actions?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, id, gap = 'md', as = 'section', class: className = '', actions, children } = $props();

  const uid = $props.id();
  const headingId = $derived(id ?? `abschnitt-${uid}`);
</script>

<svelte:element this={as} data-el="strukturblick/section" aria-labelledby={headingId} class={['min-w-0', className]}>
  <div class={['flex min-h-(--sb-zeile) items-center gap-2', gap === 'sm' ? 'mb-1' : 'mb-2']}>
    <h3 id={headingId} class={[LABEL, 'm-0']}>{title}</h3>
    {#if actions}<div class="ml-auto flex items-center gap-1">{@render actions()}</div>{/if}
  </div>
  {@render children()}
</svelte:element>
