<script>
  // atelier/list - Liste im Text (index.html .schicht ul, .ablauf ol): punkte (Strich-Marke leise), nummern (Ziffern in
  // Chakra Petch leise vor dem Eintrag, feste Breite) und symbole (Font-Awesome-Symbol in --at-text-2 je Eintrag).
  // Einträge mit Unterzeile (sub) und eine Ebene Unterpunkte (items). Zeilenabstand 4 px, Umbruch sauber eingerückt.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @typedef {{ text: string, sub?: string, icon?: string, items?: { text: string }[] }} ListEntry
   * @type {{ items: ListEntry[], variant?: 'punkte' | 'nummern' | 'symbole', class?: string }}
   */
  let { items, variant = 'punkte', class: className = '' } = $props();

  const tag = $derived(variant === 'nummern' ? 'ol' : 'ul');
  const marker = 'grid-cols-[calc(1.125rem*var(--at-faktor))_minmax(0,1fr)]';
</script>

<svelte:element this={tag} data-el="atelier/list" class={['m-0 grid list-none gap-at-l4 p-0', className]}>
  {#each items as item, i (i)}
    <li class={['grid items-baseline gap-x-at-l4', marker]}>
      {#if variant === 'nummern'}
        <span class="font-at-zahl text-at-zahl text-at-text-3" aria-hidden="true">{i + 1}.</span>
      {:else if variant === 'symbole'}
        <Icon name={item.icon ?? 'circle'} fixed class="text-at-text-2" />
      {:else}
        <span class="text-at-text-3" aria-hidden="true">-</span>
      {/if}
      <span class="min-w-0 at-umbruch">
        {item.text}
        {#if item.sub}<span class="block text-at-status text-at-text-3">{item.sub}</span>{/if}
        {#if item.items?.length}
          <ul class="m-0 mt-at-l4 grid list-none gap-at-l2 p-0">
            {#each item.items as sub, j (j)}
              <li class={['grid items-baseline gap-x-at-l4 text-at-text-2', marker]}><span class="text-at-text-3" aria-hidden="true">-</span><span class="min-w-0">{sub.text}</span></li>
            {/each}
          </ul>
        {/if}
      </span>
    </li>
  {/each}
</svelte:element>
