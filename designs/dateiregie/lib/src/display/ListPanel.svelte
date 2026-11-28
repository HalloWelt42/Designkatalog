<script>
  // dateiregie/list-panel - Liste mit Tabellenkopf (Vorgabe C7 .liste, .tabkopf): Tafelfläche mit Ecke 6 px, oben die
  // Kopfzeile auf --dr-bereich mit Linie unten: Titel 14 px 600 Nebentext (kürzt mit Auslassung), rechts die
  // Steuerung (tools: Segment Alle/Keine/Umkehren, Haken "Nur Auswahl", Sortierung). Darunter rollt der Inhalt.
  // Gemeinsamer Rahmen der Dateiliste, der Vorschau und des Ergebnisses.
  import { PANEL, LIST_PANEL, LIST_HEAD, LIST_TITLE } from './classes.js';

  /**
   * @type {{ title?: string, label?: string, class?: string, heading?: import('svelte').Snippet,
   *   tools?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, label, class: className = '', heading, tools, children } = $props();
</script>

<section data-el="dateiregie/list-panel" aria-label={label ?? title} class={[PANEL.normal, LIST_PANEL, className]}>
  <div class={LIST_HEAD}>
    <span class={LIST_TITLE} title={title}>{#if heading}{@render heading()}{:else}{title}{/if}</span>
    {#if tools}<div class="flex flex-wrap items-center gap-x-3 gap-y-2">{@render tools()}</div>{/if}
  </div>
  <div class="min-h-0 min-w-0">{@render children()}</div>
</section>
