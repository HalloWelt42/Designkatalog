<script>
  // dateiregie/extension-tiles - Endungs-Schalter (Vorgabe C3 .endungen): gleich große Kacheln (mindestens 100 px,
  // Lücke 6 px), häufigste Endung zuerst, dahinter gewählte, die im Ordner nicht vorkommen (Zahl 0). Mehrere wählbar
  // (oder-Verknüpfung). Zugeklappt genau zwei Zeilen: die Spaltenzahl wird aus dem Raster gemessen; die letzte
  // Kachel "+n" klappt auf, offen heißt sie "Weniger" (ein Knopf für beide Richtungen, der Fokus bleibt).
  // Gewählte Endungen stehen immer sichtbar, damit kein wirksamer Filter verborgen ist.
  // Leer: "Keine Endungen im Ordner." Gesperrt: alle Kacheln gesperrt (Grund steht beim Aufrufer).
  import Icon from '../foundations/Icon.svelte';
  import ExtensionTile from './ExtensionTile.svelte';
  import { TILE, TILE_MORE, TILE_GRID } from './classes.js';
  import { SMALL } from '../foundations/classes.js';

  /**
   * @typedef {{ ending: string, count: number, art?: import('../foundations/arten.js').Art }} Endung
   * @type {{
   *   endings: Endung[], selected?: string[], rows?: number, open?: boolean, label?: string, disabled?: boolean,
   *   onchange?: (selected: string[]) => void, class?: string
   * }}
   */
  let { endings, selected = $bindable([]), rows = 2, open = $bindable(false), label = 'Endungen', disabled = false, onchange, class: className = '' } = $props();

  const uid = $props.id();
  let columns = $state(Infinity);

  /** Spaltenzahl des Rasters (auto-fill) messen, damit zugeklappt genau zwei Zeilen gefüllt werden */
  function measure(/** @type {HTMLElement} */ node) {
    const read = () => (columns = Math.max(1, getComputedStyle(node).gridTemplateColumns.split(' ').length));
    const observer = new ResizeObserver(read);
    observer.observe(node);
    read();
    return { destroy: () => observer.disconnect() };
  }

  const all = $derived([
    ...endings.map((e) => ({ ...e, missing: false })),
    ...selected.filter((s) => !endings.some((e) => e.ending === s)).map((s) => ({ ending: s, count: 0, art: undefined, missing: true })),
  ]);
  const room = $derived(rows * columns);
  const shown = $derived.by(() => {
    if (open || all.length <= room) return all;
    const keep = new Set(selected);
    let free = room - 1 - all.filter((e) => keep.has(e.ending)).length;
    for (const e of all) {
      if (free <= 0) break;
      if (!keep.has(e.ending)) {
        keep.add(e.ending);
        free--;
      }
    }
    return all.filter((e) => keep.has(e.ending));
  });
  const hidden = $derived(all.length - shown.length);

  /** @param {string} ending */
  function toggle(ending) {
    selected = selected.includes(ending) ? selected.filter((s) => s !== ending) : [...selected, ending];
    onchange?.(selected);
  }
</script>

<div data-el="dateiregie/extension-tiles" id="{uid}-kacheln" role="group" aria-label={label} use:measure class={[TILE_GRID, className]}>
  {#each shown as e (e.ending)}
    <ExtensionTile ending={e.ending} count={e.count} art={e.art} missing={e.missing} pressed={selected.includes(e.ending)} {disabled} onclick={() => toggle(e.ending)} />
  {:else}
    <span class={[SMALL, 'col-span-full py-2']}>Keine Endungen im Ordner.</span>
  {/each}
  {#if hidden > 0 || (open && all.length > room)}
    <button
      type="button"
      aria-expanded={open}
      aria-controls="{uid}-kacheln"
      title={open ? 'Nur die häufigsten Endungen zeigen' : 'Alle ' + all.length + ' Endungen zeigen'}
      {disabled}
      onclick={() => (open = !open)}
      class={[TILE, TILE_MORE]}
    >
      <Icon name={open ? 'chevron-up' : 'chevron-down'} class="text-center" />
      <span class="truncate">{open ? 'Weniger' : '+' + hidden}</span>
    </button>
  {/if}
</div>
