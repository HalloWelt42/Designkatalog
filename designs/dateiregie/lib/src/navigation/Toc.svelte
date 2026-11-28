<script>
  // dateiregie/toc - Inhaltsverzeichnis (Abschnitt 4): Liste aus Einträgen (B5) ohne Symbol, 36 px, Einrückung je
  // Ebene 0,85rem, der aktuelle Abschnitt hinterlegt (aria-current="location", weicher Akzent, Akzent 600).
  // Verweise auf Anker (href); lange Titel brechen um. Ohne current folgt das Verzeichnis keiner Rollposition
  // (nichts erscheint erst beim Rollen); onselect meldet die Wahl.
  import NavItem from './NavItem.svelte';
  import { SIDEBAR_LABEL } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, href: string, level?: number }} Entry
   * @type {{ items: Entry[], current?: string, onselect?: (id: string) => void, title?: string, label?: string, class?: string }}
   */
  let { items, current = $bindable(), onselect, title, label = 'Inhalt', class: className = '' } = $props();
</script>

<nav data-el="dateiregie/toc" aria-label={label} class={['grid min-w-0 content-start gap-1', className]}>
  {#if title}<span class={SIDEBAR_LABEL}>{title}</span>{/if}
  <ol class="m-0 grid list-none gap-0.5 p-0">
    {#each items as item (item.id)}
      <li>
        <NavItem
          label={item.label}
          href={item.href}
          level={item.level ?? 0}
          size="wrap"
          current={item.id === current ? 'location' : false}
          class={item.level ? 'text-dr-klein' : ''}
          onclick={() => {
            current = item.id;
            onselect?.(item.id);
          }}
        />
      </li>
    {/each}
  </ol>
</nav>
