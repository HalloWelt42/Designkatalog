<script>
  // atelier/column-view - Spaltenansicht (G6 .at-spalten): Ordner nebeneinander in Spalten zu 220 px (mal Schriftfaktor)
  // auf --at-feld, getrennt durch 1 px Linien; die Ansicht rollt waagrecht mit den Rollleisten der Werkbank und rückt
  // die zuletzt geöffnete Spalte ins Bild. Einträge 22 px mit Symbol der Art in deren Farbe, Name und fa-chevron-right
  // bei Ordnern. Der gewählte Pfad ist --at-wahl in der Spalte mit Fokus, in früheren Spalten heller. Ist das Letzte eine
  // Datei, zeigt eine letzte Spalte die Vorschau (Snippet preview). Tastatur: hoch und runter wählen in der Spalte,
  // rechts öffnet den Ordner, links geht zurück, Enter öffnet (onopen).
  // multiple erlaubt Mehrfachauswahl in der Spalte des letzten Pfadteils (auswahl.js): Befehlstaste nimmt dazu oder
  // heraus, Umschalt wählt die Spanne, Umschalt mit Pfeil erweitert, Befehlstaste-A wählt die ganze Spalte. Sind mehrere
  // gewählt, enden die Spalten dort (keine Folgespalte, keine Vorschau); selected ist bindbar.
  import Icon from '../foundations/Icon.svelte';
  import { ART_BY_ID, artVon } from '../display/arten.js';
  import { rolleInBereich } from '../helpers/scroll.js';
  import { waehle, mods } from './auswahl.js';
  import { SCROLLBARS, ROW_SELECTED, ROW_SELECTED_MORE } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, art?: import('../display/arten.js').Art, children?: ColumnNode[], meta?: string }} ColumnNode
   * @type {{ root: ColumnNode[], path?: string[], label: string, multiple?: boolean, selected?: string[],
   *   onopen?: (id: string) => void, class?: string, preview?: import('svelte').Snippet<[ColumnNode]> }}
   */
  let { root, path = $bindable([]), label, multiple = false, selected = $bindable([]), onopen, class: className = '', preview } = $props();

  /** @type {HTMLElement} */
  let scroller;
  /** @type {Record<string, HTMLElement>} */
  const rows = {};

  /** Spalten aus dem Pfad: Wurzel, dann die Kinder jedes gewählten Ordners */
  const pathColumns = $derived.by(() => {
    const cols = [root];
    let list = root;
    for (const id of path) {
      const node = list.find((n) => n.id === id);
      if (!node?.children) break;
      cols.push(node.children);
      list = node.children;
    }
    return cols;
  });

  /** Spalte des letzten Pfadteils und die dort gewählten Einträge (ohne Mehrfachauswahl nur das Pfadende) */
  const activeCol = $derived(Math.max(0, path.length - 1));
  const activeList = $derived(pathColumns[activeCol] ?? []);
  const chosen = $derived(
    multiple && selected.length > 1 && selected.every((id) => activeList.some((n) => n.id === id)) ? selected : path.length ? [path[activeCol]] : [],
  );
  const many = $derived(chosen.length > 1);
  let anchor = $state(/** @type {string | null} */ (null));

  /** Mehrere gewählt: die Spalten enden an der Spalte der Wahl */
  const columns = $derived(many ? pathColumns.slice(0, activeCol + 1) : pathColumns);

  const lastNode = $derived.by(() => {
    let list = root;
    let node = null;
    for (const id of path) {
      node = list.find((n) => n.id === id) ?? null;
      if (!node) break;
      list = node.children ?? [];
    }
    return node;
  });

  const focusCol = $derived(Math.max(0, Math.min(path.length - 1, columns.length - 1)));

  $effect(() => {
    void columns.length;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  });

  const kind = (n) => (n.children ? ART_BY_ID.ordner : (ART_BY_ID[n.art ?? artVon(n.label)] ?? ART_BY_ID.sonst));

  function choose(col, node) {
    path = [...path.slice(0, col), node.id];
    selected = [node.id];
    anchor = node.id;
  }

  /** Klick oder Umschalt-Pfeil mit Befehlstaste oder Umschalt: Mehrfachauswahl in der Spalte */
  function chooseWith(event, col, list, node) {
    const m = mods(event);
    if (!multiple || (!m.meta && !m.shift)) return choose(col, node);
    const order = list.map((n) => n.id);
    const base = col === activeCol ? chosen : [];
    const next = waehle(order, base, node.id, m, col === activeCol ? (anchor ?? path[activeCol] ?? null) : null);
    if (!next.selected.length) return;
    path = [...path.slice(0, col), next.selected.includes(node.id) ? node.id : next.selected.at(-1) ?? node.id];
    selected = next.selected;
    anchor = next.anchor;
  }

  function focusRow(id) {
    queueMicrotask(() => {
      rows[id]?.focus();
      rolleInBereich(rows[id]);
    });
  }

  function onkeydown(event, col, list, index) {
    const node = list[index];
    if (multiple && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a') {
      path = [...path.slice(0, col), node.id];
      selected = list.map((n) => n.id);
      anchor = node.id;
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const next = list[index + (event.key === 'ArrowDown' ? 1 : -1)];
      if (next) {
        if (event.shiftKey) chooseWith({ shiftKey: true }, col, list, next);
        else choose(col, next);
        focusRow(next.id);
      }
    } else if (event.key === 'ArrowRight' && node.children?.length) {
      choose(col, node);
      const first = node.children[0];
      path = [...path.slice(0, col + 1), first.id];
      focusRow(first.id);
    } else if (event.key === 'ArrowLeft' && col > 0) {
      const parent = path[col - 1];
      path = path.slice(0, col);
      focusRow(parent);
    } else if (event.key === 'Enter') {
      onopen?.(node.id);
    } else return;
    event.preventDefault();
  }
</script>

<div
  bind:this={scroller}
  data-el="atelier/column-view"
  class={['grid min-h-0 min-w-0 auto-cols-[calc(13.75rem*var(--at-faktor))] grid-flow-col overflow-x-auto border border-at-rand bg-at-feld', SCROLLBARS, className]}
>
  {#each columns as list, col (col)}
    <div role="listbox" aria-multiselectable={multiple && col === activeCol ? 'true' : undefined} aria-label={col === 0 ? label : `Inhalt von ${columns[col - 1].find((n) => n.id === path[col - 1])?.label ?? ''}`} class={['min-h-0 overflow-y-auto py-at-l2 shadow-[inset_-1px_0_0_var(--at-rand)]', SCROLLBARS]}>
      {#each list as node, i (node.id)}
        {@const on = col === activeCol ? chosen.includes(node.id) : path[col] === node.id}
        {@const k = kind(node)}
        <div
          bind:this={rows[node.id]}
          role="option"
          aria-selected={on}
          tabindex={path[col] === node.id || (path[col] === undefined && i === 0 && col === 0) ? 0 : -1}
          onclick={(e) => chooseWith(e, col, list, node)}
          ondblclick={() => onopen?.(node.id)}
          onkeydown={(e) => onkeydown(e, col, list, i)}
          class={[
            'grid h-[calc(1.375rem*var(--at-faktor))] cursor-default grid-cols-[calc(1rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-at-l6 px-at-l8 whitespace-nowrap outline-none',
            on ? (col === focusCol ? ROW_SELECTED : ROW_SELECTED_MORE) : 'hover:bg-at-hover focus-visible:bg-at-hover',
            on && 'focus-visible:bg-at-wahl-fokus focus-visible:font-semibold',
          ]}
        >
          <Icon name={k.icon} variant={node.children && on ? 'regular' : k.iconVariant} fixed class={['text-at-zahl', k.text]} />
          <span class="min-w-0 truncate">{node.label}</span>
          {#if node.children}<Icon name="chevron-right" class="text-at-skala text-at-text-3" />{:else if node.meta}<span class="font-at-zahl text-at-einheit text-at-text-3">{node.meta}</span>{:else}<span></span>{/if}
        </div>
      {/each}
    </div>
  {/each}
  {#if lastNode && !lastNode.children && preview && !many}
    <div class="grid min-h-0 content-start gap-at-l6 p-at-l8">{@render preview(lastNode)}</div>
  {/if}
</div>
