<script>
  // dateiregie/footer - Fußzeile (Abschnitt 4, wie die Statuszeile B10): Fläche --dr-leiste mit Linie oben, 13 px
  // Nebentext. Oben wahlweise Spalten mit Etikett und Verweisen (leise, Hover Haupttext) im Raster in ganzen Teilen
  // (vier, zwei, eins), unten eine Zeile mit Zeichen und Name links, Hinweis (Snippet children) und rechts die
  // Version in Chakra Petch. Die Zeile bricht um, statt abzuschneiden.
  import Icon from '../foundations/Icon.svelte';
  import Link from '../actions/Link.svelte';
  import { RASTER } from '../layout/classes.js';

  /**
   * @typedef {{ label: string, href: string }} Entry
   * @typedef {{ id: string, title: string, links: Entry[] }} Column
   * @type {{ name: string, version?: string, columns?: Column[], parts?: 2 | 3 | 4, label?: string, class?: string,
   *   children?: import('svelte').Snippet }}
   */
  let { name, version, columns = [], parts = 4, label = 'Fußzeile', class: className = '', children } = $props();
</script>

<footer data-el="dateiregie/footer" aria-label={label} class={['min-w-0 border-t border-dr-rand bg-dr-leiste text-dr-marke text-dr-text-2', className]}>
  {#if columns.length}
    <div class={['px-4 pt-4 pb-2', RASTER[parts]]}>
      {#each columns as col (col.id)}
        <nav aria-label={col.title} class="grid min-w-0 content-start gap-1">
          <span class="dr-etikett text-dr-text">{col.title}</span>
          <ul class="m-0 grid list-none gap-1 p-0">
            {#each col.links as l (l.href + l.label)}<li><Link href={l.href} tone="quiet">{l.label}</Link></li>{/each}
          </ul>
        </nav>
      {/each}
    </div>
  {/if}
  <div class={['flex min-h-dr-h2 flex-wrap items-center gap-x-3 gap-y-1 px-4 py-1.5', columns.length && 'border-t border-dr-rand']}>
    <span class="flex items-center gap-2 font-semibold text-dr-text"><Icon name="folder-open" class="text-dr-ordner" />{name}</span>
    {#if children}<span class="min-w-0 flex-1 dr-umbruch">{@render children()}</span>{:else}<span class="flex-1"></span>{/if}
    {#if version}<span class="dr-zahl shrink-0 whitespace-nowrap text-dr-text-3">{version}</span>{/if}
  </div>
</footer>
