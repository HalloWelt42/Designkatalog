<script>
  // atelier/preferences-window - Einstellungsfenster mit Bereichen (G3, Inhalte und Feldform nach E5): Dialog 760 px,
  // links eine Spalte 180 px auf --at-feld mit Suchfeld oben und der Liste der Bereiche (atelier/sidebar-nav: Symbol
  // und Name, gewählt --at-wahl), rechts der Bereich (Snippet section(value)) mit Gruppen aus Kopfzeile und
  // Reglerzeilen. Änderungen wirken sofort; der Fuß hat nur "Fertig". Die Suche findet Bereiche über Namen und
  // Stichwörter ("dunkel" findet Darstellung); ohne Treffer ein leiser Satz. preview zeigt es in der Musterfläche.
  // embedded ist die eingebettete Fassung für eine Einstellungsseite: kein Dialog, kein Fuß, sie füllt den Platz
  // ihres Elternteils (volle Breite und Höhe, beide Spalten rollen in sich); open gilt dann nicht.
  import Dialog from '../overlays/Dialog.svelte';
  import Button from '../actions/Button.svelte';
  import SearchInput from '../forms/SearchInput.svelte';
  import SidebarNav from '../navigation/SidebarNav.svelte';
  import { QUIET } from '../foundations/classes.js';
  import { WINDOW_SIDE, WINDOW_SPLIT } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, keywords?: string, disabled?: boolean, reason?: string }} Area
   * @type {{
   *   open?: boolean, title?: string, areas: Area[], value?: string, query?: string, preview?: boolean, embedded?: boolean,
   *   onclose?: () => void, section: import('svelte').Snippet<[string]>, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title = 'Einstellungen',
    areas,
    value = $bindable(areas[0]?.value),
    query = $bindable(''),
    preview = false,
    embedded = false,
    onclose,
    section,
    class: className = '',
  } = $props();

  const norm = (/** @type {string} */ s) => s.toLocaleLowerCase('de-DE');
  const found = $derived(areas.filter((a) => !query.trim() || norm(`${a.label} ${a.keywords ?? ''}`).includes(norm(query.trim()))));
  const current = $derived(areas.find((a) => a.value === value));

  function done() {
    open = false;
    onclose?.();
  }
</script>

{#snippet body(/** @type {string} */ size)}
  <div data-el="atelier/preferences-window" class={[WINDOW_SPLIT, size, embedded && className]}>
    <div class={WINDOW_SIDE}>
      <div class="p-at-l6 pb-at-l2"><SearchInput bind:value={query} label="Einstellungen suchen" placeholder="Suchen" /></div>
      {#if found.length}
        <SidebarNav groups={[{ items: found }]} bind:value label="Bereiche" />
      {:else}
        <p class={[QUIET, 'px-at-l8 py-at-l6']} role="status">Kein Bereich gefunden</p>
      {/if}
    </div>
    <div class="min-h-0 overflow-y-auto p-at-l12 @container" role="region" aria-label={current?.label}>
      {@render section(value)}
    </div>
  </div>
{/snippet}

{#if embedded}
  {@render body('size-full bg-at-flaeche text-at-basis leading-[1.3] text-at-text')}
{:else}
  <Dialog bind:open {title} size="einstellungen" flush {preview} {onclose} class={className}>
    {@render body('h-[min(calc(26rem*var(--at-faktor)),70vh)]')}
    {#snippet footer()}
      <Button variant="primary" onclick={done}>Fertig</Button>
    {/snippet}
  </Dialog>
{/if}
