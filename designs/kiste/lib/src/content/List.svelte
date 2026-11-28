<script>
  // kiste/list - Liste (A6, Abschnitt 4): bullet (Punkt, Einzug 1,4em), number (Zahl), plain (ohne Punkte), inline
  // (waagrecht mit Trennpunkt, bricht um), check (Haken in Moos, für Merkmale). Lücke 0,35em. items als Text oder
  // Snippet item(entry).
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ items: any[], variant?: 'bullet' | 'number' | 'plain' | 'inline' | 'check', class?: string,
   *   item?: import('svelte').Snippet<[any]> }}
   */
  let { items = [], variant = 'bullet', class: className = '', item } = $props();

  const looks = {
    bullet: 'grid list-disc gap-[0.35em] ps-[1.4em] marker:text-ki-tinte-leise',
    number: 'grid list-decimal gap-[0.35em] ps-[1.4em] marker:font-ki-code marker:text-[0.85em] marker:text-ki-tinte-leise',
    plain: 'grid list-none gap-[0.35em] p-0',
    inline: 'flex list-none flex-wrap gap-x-3 gap-y-1 p-0 [&>li+li]:before:mr-3 [&>li+li]:before:text-ki-tinte-blass [&>li+li]:before:content-["·"]',
    check: 'grid list-none gap-[0.35em] p-0',
  };
</script>

<svelte:element this={variant === 'number' ? 'ol' : 'ul'} data-el="kiste/list" class={['m-0 min-w-0', looks[variant], className]}>
  {#each items as entry, i (i)}
    <li class={['min-w-0 ki-umbruch', variant === 'check' && 'grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-2']}>
      {#if variant === 'check'}<Icon name="check" class="text-ki-moos" />{/if}
      {#if item}{@render item(entry)}{:else}<span>{entry}</span>{/if}
    </li>
  {/each}
</svelte:element>
