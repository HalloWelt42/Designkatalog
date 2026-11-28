<script>
  // strukturblick/sidebar - Linke Leiste der Schale (Vorgabe B8): Rollfeld mit Abschnitten (SidebarSection) und
  // Einträgen (SidebarItem), unten der Leistenfuß mit Fassung. Fläche wie Kopf und Fuß, Linie rechts.
  // Die Breite gibt der Träger vor (Schale: --sb-leiste-breite). Ist der Container "leiste": unter 8rem
  // (Schale schmal, 56 px) zeigen alle Teile nur Symbole, Namen bleiben für Vorleser und als Hinweis.
  import Icon from '../foundations/Icon.svelte';
  import { BAR_SIDE, NARROW_HIDE, NARROW_CENTER } from './classes.js';

  /**
   * @type {{ label?: string, footer?: string, footerIcon?: string, footerSnippet?: import('svelte').Snippet,
   *   children: import('svelte').Snippet, class?: string }}
   */
  let { label = 'Dokumente und Werkzeuge', footer, footerIcon = 'circle-info', footerSnippet, children, class: className = '' } = $props();
</script>

<nav data-el="strukturblick/sidebar" aria-label={label} class={['@container/leiste flex min-h-0 flex-col', BAR_SIDE, className]}>
  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-2 pt-2 pb-4">
    {@render children()}
  </div>
  {#if footer || footerSnippet}
    <div class={['flex items-center gap-2 px-3 py-2 text-sb-marke text-sb-text-3 sb-linie-oben', NARROW_CENTER]} title={footer}>
      {#if footerSnippet}
        {@render footerSnippet()}
      {:else}
        <Icon name={footerIcon} />
        <span class={['min-w-0 truncate', NARROW_HIDE]}>{footer}</span>
      {/if}
    </div>
  {/if}
</nav>
