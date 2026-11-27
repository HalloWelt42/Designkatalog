<script>
  // mirage/section - Seitenabschnitt mit den Abständen der Vorlage (Unterseiten 64 / 80 / 96 px nach oben,
  // letzter Abschnitt 96 px nach unten), wahlweise gleich im Seitencontainer.
  import Container from './Container.svelte';

  /**
   * @type {{
   *   space?: 'sm' | 'md' | 'lg' | 'none', last?: boolean, contained?: boolean,
   *   as?: string, id?: string, class?: string, children: import('svelte').Snippet
   * }}
   */
  let { space = 'md', last = false, contained = true, as = 'section', id, class: className = '', children } = $props();

  const spaces = { none: '', sm: 'mt-16', md: 'mt-20', lg: 'mt-24' };
</script>

<svelte:element this={as} {id} data-el="mirage/section" class={[spaces[space], last && 'pb-24', className]}>
  {#if contained}
    <Container>{@render children()}</Container>
  {:else}
    {@render children()}
  {/if}
</svelte:element>
