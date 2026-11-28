<script>
  // strukturblick/toc - Inhaltsverzeichnis eines Artikels (Vorgabe Abschnitt 4, toc; Themenliste des Lexikons E7):
  // Etikett als Titel, darunter Einträge der Leiste in --sb-klein, Unterabschnitte eingerückt, der aktuelle
  // Abschnitt erhaben mit leuchtendem Symbol (aria-current location). Klick setzt den Abschnitt (onselect)
  // und folgt dem Sprungverweis.
  import SidebarItem from './SidebarItem.svelte';

  /**
   * @typedef {{ id: string, label: string, level?: number, href?: string }} TocItem
   * @type {{ items: TocItem[], value?: string, title?: string, onselect?: (id: string) => void, class?: string }}
   */
  let { items, value = $bindable(items[0]?.id), title = 'Auf dieser Seite', onselect, class: className = '' } = $props();

  const id = $props.id();

  /** @param {string} next */
  function choose(next) {
    value = next;
    onselect?.(next);
  }
</script>

<nav data-el="strukturblick/toc" aria-labelledby="{id}-titel" class={['flex min-w-0 flex-col', className]}>
  <p id="{id}-titel" class="m-0 px-2 pb-1 sb-etikett">{title}</p>
  {#each items as item (item.id)}
    <SidebarItem
      label={item.label}
      icon={(item.level ?? 0) === 0 ? 'hashtag' : undefined}
      href={item.href ?? `#${item.id}`}
      size="sm"
      indent={item.level ?? 0}
      active={item.id === value}
      current="location"
      onclick={() => choose(item.id)}
    />
  {/each}
</nav>
