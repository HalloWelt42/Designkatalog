<script>
  // atelier/data-grid - Tabelle mit Spaltenbreite, Sortierung und Wahl (G6 .at-raster): Zahlen und Text in Chakra
  // Petch 12 px auf --at-feld, Zellen 20 px mit 1 px Linien als Schatten. Spaltenköpfe und Zeilennummern wie das Lineal
  // (--at-lineal-grund, leise), beide bleiben beim Rollen stehen; der Bereich rollt in beide Richtungen mit den
  // Rollleisten der Werkbank. Die Tabelle ist so breit wie ihre Spalten (max-content), Spalten werden nie gedrückt;
  // eine Spalte mit grow nimmt den übrigen Platz. Sortieren über Klick auf den Kopf (fa-sort-up, fa-sort-down, Kopf
  // 600, aria-sort); eine eigene Vergleichsregel je Spalte (compare(a, b, dir)) ordnet zwei Zeilen für die Richtung
  // selbst, etwa Ordner immer oben, sonst Zahlen nach Wert und Text nach deutscher Ordnung. Spaltenbreite am Griff ziehen, mit Pfeilen bei Fokus ±8 px, Doppelklick setzt die Vorgabe zurück.
  // Ausrichtung je Spalte (align), sonst Zahlen rechts; je Zelle über cellAlign (gewinnt vor der Spalte, auch im Feld
  // beim Bearbeiten). Inhalt je Zelle über das Snippet cell, Klassen je Zelle über cellClass (fett, Füllung aus
  // Marken); die Wahl liegt immer über einer solchen Füllung.
  //
  // mode cell (Tabellenkalkulation): Klick wählt die Zelle, Umschalt-Klick und Umschalt-Pfeile erweitern die Spanne,
  // Klick auf die Zeilennummer wählt die Zeile, Befehlstaste-A alles. active und anchor sind bindbar (Spanne vom Anker
  // bis zur aktiven Zelle) und lassen sich von außen setzen. Die aktive Zelle hebt sich durch die tiefere Wahlfläche
  // und 600 ab, die übrige Spanne durch --at-wahl; nie ein Rahmen. Pfeile, Pos1, Ende und Bild auf und ab bewegen die
  // aktive Zelle. Bearbeiten (editable): F2, Enter, Doppelklick oder Tippen öffnen das Feld in der Zelle; Enter
  // übernimmt und geht nach unten, Tab nach rechts (Umschalt zurück), Esc verwirft, Verlassen übernimmt. onedit meldet
  // den Text, das Raster ändert die Zeilen nie selbst. editing ist bindbar (Formelzeile); setzt das Programm den Text
  // von außen (etwa einen eingesetzten Bezug), steht die Einfügemarke am Ende und das Feld rollt dorthin.
  //
  // mode row (Listenansicht): ganze Zeilen 22 px ohne Zellenlinien, Mehrfachauswahl wie überall (auswahl.js): Klick,
  // Befehlstaste, Umschalt, Aufziehen auf freier Fläche, Pfeile (mit Umschalt erweiternd), Befehlstaste-A, Esc;
  // Enter und Doppelklick öffnen (onopen), Rechtsklick auf eine nicht gewählte Zeile wählt sie allein. Ohne Zeilen
  // steht unter den Köpfen der Satz aus empty.
  //
  // onselection meldet die Wahl (Spanne und Werte bzw. Kennungen) ohne Rückkopplung: der Rückruf läuft ungetrackt.
  import { tick, untrack } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import { waehle, mods, sortiert } from './auswahl.js';
  import { FOCUS, FOCUS_SELECTED, BARE_INPUT } from '../helpers/classes.js';
  import { SCROLLBARS, ROW_SELECTED, CELL_SELECTED_OVER, CELL_ACTIVE_OVER, CELL_EDITING, LASSO } from './classes.js';

  /**
   * @typedef {{ key: string, label: string, width?: number, grow?: boolean, numeric?: boolean, decimals?: number,
   *   align?: 'left' | 'center' | 'right', sortable?: boolean, editable?: boolean,
   *   compare?: (a: Record<string, any>, b: Record<string, any>, dir: 'asc' | 'desc') => number }} GridColumn
   * @typedef {{ r0: number, c0: number, r1: number, c1: number }} Range
   * @typedef {{ r: number, c: number }} Cell
   * @typedef {{ row: Record<string, any>, col: GridColumn, value: any, text: string, r: number, c: number, active: boolean, selected: boolean }} CellInfo
   * @type {{ columns: GridColumn[], rows: Record<string, any>[], label: string, mode?: 'cell' | 'row',
   *   sort?: { key: string, dir: 'asc' | 'desc' } | null, rowNumbers?: boolean,
   *   active?: Cell, anchor?: Cell, selected?: string[], editable?: boolean, editing?: { r: number, c: number, text: string } | null,
   *   editValue?: (row: Record<string, any>, col: GridColumn) => string,
   *   onedit?: (info: { row: Record<string, any>, col: GridColumn, r: number, c: number, value: string }) => void,
   *   onselection?: (info: { range: Range, cells: any[], ids: string[] }) => void, onopen?: (id: string) => void,
   *   cell?: import('svelte').Snippet<[CellInfo]>, cellClass?: (row: Record<string, any>, col: GridColumn, r: number, c: number) => any,
   *   cellAlign?: (row: Record<string, any>, col: GridColumn, r: number, c: number) => 'left' | 'center' | 'right' | undefined,
   *   empty?: string, class?: string }}
   */
  let {
    columns,
    rows,
    label,
    mode = 'cell',
    sort = $bindable(null),
    rowNumbers = mode === 'cell',
    active = $bindable({ r: 0, c: 0 }),
    anchor = $bindable({ r: 0, c: 0 }),
    selected = $bindable([]),
    editable = false,
    editing = $bindable(null),
    editValue,
    onedit,
    onselection,
    onopen,
    cell,
    cellClass,
    cellAlign,
    empty = 'Keine Einträge',
    class: className = '',
  } = $props();

  const DEFAULT_WIDTH = 96;
  const PAGE = 10;
  /** Spaltenbreiten in px bei Faktor 1 */
  let widths = $state(/** @type {Record<string, number>} */ ({}));
  $effect.pre(() => {
    for (const col of columns) if (widths[col.key] === undefined) widths[col.key] = col.width ?? DEFAULT_WIDTH;
  });

  /** @type {HTMLElement} */
  let scroller;
  /** @type {HTMLElement} */
  let head;
  /** @type {HTMLInputElement | undefined} */
  let input = $state();

  const isRow = $derived(mode === 'row');
  const sorted = $derived.by(() => {
    if (!sort) return rows;
    const { key, dir } = sort;
    const own = columns.find((c) => c.key === key)?.compare;
    if (own) return [...rows].sort((a, b) => own(a, b, dir));
    const factor = dir === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = a[key];
      const y = b[key];
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * factor;
      return String(x ?? '').localeCompare(String(y ?? ''), 'de') * factor;
    });
  });
  const idOf = (row, r) => String(row.id ?? r);
  const order = $derived(sorted.map(idOf));
  const last = $derived({ r: Math.max(0, sorted.length - 1), c: Math.max(0, columns.length - 1) });

  const range = $derived({
    r0: Math.min(anchor.r, active.r),
    r1: Math.max(anchor.r, active.r),
    c0: Math.min(anchor.c, active.c),
    c1: Math.max(anchor.c, active.c),
  });

  $effect(() => {
    if (isRow) {
      const ids = [...selected];
      untrack(() => onselection?.({ range, cells: [], ids }));
      return;
    }
    const { r0, r1, c0, c1 } = range;
    const cells = [];
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) cells.push(sorted[r]?.[columns[c]?.key]);
    untrack(() => onselection?.({ range, cells, ids: [] }));
  });

  const inRange = (r, c) => r >= range.r0 && r <= range.r1 && c >= range.c0 && c <= range.c1;

  const fmt = (v, col) =>
    typeof v === 'number'
      ? v.toLocaleString('de-DE', col?.decimals === undefined ? undefined : { minimumFractionDigits: col.decimals, maximumFractionDigits: col.decimals })
      : String(v ?? '');
  const px = (w) => `calc(${w / 16}rem * var(--at-faktor))`;
  const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' };
  const alignOf = (col) => col.align ?? (col.numeric ? 'right' : 'left');
  /** Ausrichtung einer Zelle: cellAlign vor der Spalte */
  const cellAlignOf = (row, col, r, c) => cellAlign?.(row, col, r, c) ?? alignOf(col);
  const canEdit = (col) => col.editable ?? editable;

  /** Breite der Tabelle: ohne grow so breit wie die Spalten, mit grow volle Breite und die Spalten als Mindestmaß */
  const hasGrow = $derived(columns.some((c) => c.grow));
  const minWidth = $derived(px(columns.reduce((sum, c) => sum + (widths[c.key] ?? c.width ?? DEFAULT_WIDTH), rowNumbers ? 36 : 0)));

  function setSort(col) {
    if (!col.sortable) return;
    sort = sort?.key === col.key ? { key: col.key, dir: sort.dir === 'asc' ? 'desc' : 'asc' } : { key: col.key, dir: 'asc' };
  }

  // ---------- Ins Bild holen und Fokus ----------
  /** Rollt nur das Raster so, dass das Element ganz sichtbar ist; Kopf und Zeilennummern stehen davor */
  function reveal(el) {
    if (!el || !scroller) return;
    const b = scroller.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const top = b.top + scroller.clientTop + (head?.offsetHeight ?? 0);
    const left = b.left + scroller.clientLeft + (rowNumbers && !isRow ? /** @type {HTMLElement} */ (head?.querySelector('th'))?.offsetWidth ?? 0 : 0);
    const bottom = b.top + scroller.clientTop + scroller.clientHeight;
    const right = b.left + scroller.clientLeft + scroller.clientWidth;
    if (r.top < top) scroller.scrollTop -= top - r.top;
    else if (r.bottom > bottom) scroller.scrollTop += r.bottom - bottom;
    if (!isRow) {
      if (r.left < left) scroller.scrollLeft -= left - r.left;
      else if (r.right > right) scroller.scrollLeft += Math.min(r.right - right, r.left - left);
    }
  }

  const cellEl = (r, c) => /** @type {HTMLElement | null} */ (scroller?.querySelector(`[data-zelle="${r}-${c}"]`));
  const rowEl = (id) => /** @type {HTMLElement | null} */ (scroller?.querySelector(`[data-zeile="${CSS.escape(id)}"]`));

  /** Fokus auf die aktive Zelle bzw. die Zeile im Fokus */
  export function focus() {
    const el = isRow ? rowEl(focusId ?? order[0]) : cellEl(active.r, active.c);
    reveal(el);
    el?.focus({ preventScroll: true });
  }

  /** Von außen gesetzte aktive Zelle ins Bild holen (ohne Fokus zu nehmen) */
  $effect(() => {
    if (isRow) return;
    const { r, c } = active;
    tick().then(() => reveal(cellEl(r, c)));
  });

  // ---------- mode cell: Zellenwahl ----------
  function pick(r, c, extend) {
    active = { r, c };
    if (!extend) anchor = { r, c };
    tick().then(focus);
  }

  function pickRow(r, extend) {
    anchor = { r: extend ? anchor.r : r, c: 0 };
    active = { r, c: last.c };
    tick().then(focus);
  }

  function oncellkey(event) {
    if (editing) return;
    const meta = event.metaKey || event.ctrlKey;
    const col = columns[active.c];
    if (meta && event.key.toLowerCase() === 'a') {
      anchor = { r: 0, c: 0 };
      active = { ...last };
      event.preventDefault();
      return;
    }
    if (col && canEdit(col) && (event.key === 'F2' || event.key === 'Enter')) {
      event.preventDefault();
      edit(active.r, active.c);
      return;
    }
    if (col && canEdit(col) && event.key.length === 1 && !meta && !event.altKey) {
      event.preventDefault();
      edit(active.r, active.c, event.key);
      return;
    }
    let { r, c } = active;
    switch (event.key) {
      case 'ArrowDown': r = Math.min(last.r, r + 1); break;
      case 'ArrowUp': r = Math.max(0, r - 1); break;
      case 'ArrowRight': c = Math.min(last.c, c + 1); break;
      case 'ArrowLeft': c = Math.max(0, c - 1); break;
      case 'Home': c = 0; if (meta) r = 0; break;
      case 'End': c = last.c; if (meta) r = last.r; break;
      case 'PageDown': r = Math.min(last.r, r + PAGE); break;
      case 'PageUp': r = Math.max(0, r - PAGE); break;
      default: return;
    }
    event.preventDefault();
    pick(r, c, event.shiftKey);
  }

  // ---------- Bearbeiten in der Zelle ----------
  /**
   * Öffnet das Feld in einer Zelle; text ersetzt den Inhalt (Tippen), sonst steht der Wert darin.
   * @param {number} r @param {number} c @param {string} [text]
   */
  export async function edit(r = active.r, c = active.c, text) {
    const row = sorted[r];
    const col = columns[c];
    if (!row || !col || !canEdit(col)) return;
    active = { r, c };
    anchor = { r, c };
    editing = { r, c, text: text ?? editValue?.(row, col) ?? (typeof row[col.key] === 'number' ? fmt(row[col.key], {}) : String(row[col.key] ?? '')) };
    await tick();
    reveal(cellEl(r, c));
    input?.focus({ preventScroll: true });
    toEnd();
  }

  /** Einfügemarke ans Ende des Felds und das Feld dorthin rollen (langer Text, eingesetzter Bezug) */
  function toEnd() {
    if (!input) return;
    const end = input.value.length;
    input.setSelectionRange(end, end);
    input.scrollLeft = input.scrollWidth;
  }

  /** Text, den das Feld selbst getippt hat; anderer Text in editing kam von außen */
  let typed = '';
  $effect(() => {
    const text = editing?.text;
    if (text === undefined || text === typed) return;
    tick().then(() => {
      if (input && input.value === text) toEnd();
    });
  });

  function commit() {
    if (!editing) return;
    const { r, c, text } = editing;
    editing = null;
    const row = sorted[r];
    const col = columns[c];
    if (row && col) onedit?.({ row, col, r, c, value: text });
  }

  function cancel() {
    editing = null;
    tick().then(focus);
  }

  function oneditkey(event) {
    event.stopPropagation();
    if (!editing) return;
    const { r, c } = editing;
    if (event.key === 'Escape') {
      event.preventDefault();
      cancel();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      commit();
      pick(event.shiftKey ? Math.max(0, r - 1) : Math.min(last.r, r + 1), c, false);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      commit();
      pick(r, event.shiftKey ? Math.max(0, c - 1) : Math.min(last.c, c + 1), false);
    }
  }

  // ---------- mode row: Zeilenwahl ----------
  let rowAnchor = $state(/** @type {string | null} */ (null));
  let focusId = $state(/** @type {string | null} */ (null));
  const currentRow = $derived(focusId && order.includes(focusId) ? focusId : (selected[0] ?? order[0]));

  function clickRow(event, id) {
    const next = waehle(order, selected, id, mods(event), rowAnchor);
    selected = next.selected;
    rowAnchor = next.anchor;
    focusId = id;
  }

  function moveRow(id, extend) {
    focusId = id;
    if (extend) {
      const next = waehle(order, selected, id, { shift: true }, rowAnchor ?? currentRow);
      selected = next.selected;
      rowAnchor = next.anchor;
    } else {
      selected = [id];
      rowAnchor = id;
    }
    tick().then(focus);
  }

  function onrowkey(event, id) {
    const meta = event.metaKey || event.ctrlKey;
    const i = order.indexOf(id);
    if (meta && event.key.toLowerCase() === 'a') selected = [...order];
    else if (event.key === 'Escape') selected = [];
    else if (event.key === 'Enter') onopen?.(id);
    else if (event.key === ' ') clickRow({ metaKey: true }, id);
    else {
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: order.length - 1, PageDown: i + PAGE, PageUp: i - PAGE }[event.key];
      if (to === undefined) return;
      moveRow(order[Math.max(0, Math.min(order.length - 1, to))], event.shiftKey);
    }
    event.preventDefault();
  }

  function oncontextrow(id) {
    if (!selected.includes(id)) {
      selected = [id];
      rowAnchor = id;
    }
    focusId = id;
  }

  // Aufziehen auf freier Fläche (unter oder neben den Zeilen) wählt alle berührten Zeilen
  let lasso = $state(/** @type {{ x0: number, y0: number, x1: number, y1: number } | null} */ (null));
  function onpointerdown(event) {
    if (!isRow || event.button !== 0) return;
    const target = /** @type {HTMLElement} */ (event.target);
    if (target.closest('[data-zeile], thead')) return;
    const box = scroller.getBoundingClientRect();
    const at = (e) => ({ x: e.clientX - box.left + scroller.scrollLeft, y: e.clientY - box.top + scroller.scrollTop });
    const p0 = at(event);
    const base = event.metaKey || event.ctrlKey || event.shiftKey ? [...selected] : [];
    if (!base.length) selected = [];
    lasso = { x0: p0.x, y0: p0.y, x1: p0.x, y1: p0.y };
    scroller.setPointerCapture(event.pointerId);
    const onmove = (e) => {
      const p = at(e);
      lasso = { x0: p0.x, y0: p0.y, x1: p.x, y1: p.y };
      const top = box.top + Math.min(p0.y, p.y) - scroller.scrollTop;
      const bottom = box.top + Math.max(p0.y, p.y) - scroller.scrollTop;
      const hit = [...scroller.querySelectorAll('[data-zeile]')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top < bottom && r.bottom > top;
        })
        .map((el) => /** @type {HTMLElement} */ (el).dataset.zeile ?? '');
      selected = sortiert(order, [...base, ...hit]);
    };
    const onup = () => {
      lasso = null;
      scroller.removeEventListener('pointermove', onmove);
      scroller.removeEventListener('pointerup', onup);
    };
    scroller.addEventListener('pointermove', onmove);
    scroller.addEventListener('pointerup', onup);
  }

  // ---------- Spaltenbreite ziehen: Bildschirmpixel in Pixel bei Faktor 1 umrechnen ----------
  function startResize(event, col) {
    event.preventDefault();
    event.stopPropagation();
    const th = /** @type {HTMLElement} */ (event.currentTarget).parentElement;
    const scale = th.getBoundingClientRect().width / widths[col.key];
    const start = { x: event.clientX, w: widths[col.key] };
    const target = /** @type {HTMLElement} */ (event.currentTarget);
    target.setPointerCapture(event.pointerId);
    const onmove = (e) => (widths[col.key] = Math.max(40, Math.round(start.w + (e.clientX - start.x) / scale)));
    const onup = () => {
      target.removeEventListener('pointermove', onmove);
      target.removeEventListener('pointerup', onup);
    };
    target.addEventListener('pointermove', onmove);
    target.addEventListener('pointerup', onup);
  }

  function resizeKey(event, col) {
    const step = { ArrowRight: 8, ArrowLeft: -8 }[event.key];
    if (step) {
      event.preventDefault();
      widths[col.key] = Math.max(40, widths[col.key] + step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      widths[col.key] = col.width ?? DEFAULT_WIDTH;
    }
  }

  const headCls = 'sticky top-0 z-2 h-[calc(1.25rem*var(--at-faktor))] bg-at-lineal-grund p-0 font-normal text-at-text-3 shadow-[inset_-1px_-1px_0_var(--at-rand)]';
  const cellCls = 'h-[calc(1.25rem*var(--at-faktor))] max-w-0 cursor-cell truncate px-at-l6 whitespace-nowrap shadow-[inset_-1px_-1px_0_var(--at-rand)] outline-none';
  const rowCellCls = 'h-[calc(1.375rem*var(--at-faktor))] max-w-0 truncate px-at-l8 whitespace-nowrap';
</script>

<!-- Aufziehen auf freier Fläche gehört zur Listenansicht; die Zeilen selbst sind die Bedienelemente -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  bind:this={scroller}
  data-el="atelier/data-grid"
  onpointerdown={onpointerdown}
  class={['relative min-h-0 min-w-0 overflow-auto border border-at-rand bg-at-feld', SCROLLBARS, className]}
>
  <table
    role="grid"
    aria-label={label}
    aria-multiselectable="true"
    style:min-width={hasGrow ? minWidth : undefined}
    class={['table-fixed border-separate border-spacing-0', hasGrow ? 'w-full' : 'w-max', isRow ? 'font-at text-at-basis text-at-text' : 'font-at-zahl text-at-zahl text-at-text']}
  >
    <colgroup>
      {#if rowNumbers}<col style="width: {px(36)}" />{/if}
      {#each columns as col (col.key)}<col style:width={col.grow ? undefined : px(widths[col.key] ?? DEFAULT_WIDTH)} />{/each}
    </colgroup>
    <thead bind:this={head}>
      <tr>
        {#if rowNumbers}<th scope="col" class={[headCls, 'left-0 z-3']}><span class="at-nur-vorleser">Zeile</span></th>{/if}
        {#each columns as col, c (col.key)}
          {@const dir = sort?.key === col.key ? sort.dir : null}
          {@const right = alignOf(col) === 'right'}
          <th
            scope="col"
            aria-sort={dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : col.sortable ? 'none' : undefined}
            class={[headCls, 'text-left', isRow && 'font-at text-at-status', dir && 'font-semibold text-at-text', !isRow && range.c0 <= c && c <= range.c1 && 'text-at-text']}
          >
            {#if col.sortable}
              <button
                type="button"
                onclick={() => setSort(col)}
                class={['flex size-full min-w-0 cursor-pointer items-center gap-at-l4 border-0 bg-transparent text-left text-inherit hover:bg-at-hover hover:text-at-text focus-visible:bg-at-hover focus-visible:text-at-text', isRow ? 'px-at-l8' : 'px-at-l6']}
              >
                <span class={['min-w-0 truncate', right && 'ml-auto']}>{col.label}</span>
                <Icon name={dir === 'asc' ? 'sort-up' : dir === 'desc' ? 'sort-down' : 'sort'} class={['text-at-skala', !right && 'ml-auto', !dir && 'opacity-40']} />
              </button>
            {:else}
              <span class={['flex h-full items-center', isRow ? 'px-at-l8' : 'px-at-l6', right && 'justify-end']}><span class="truncate">{col.label}</span></span>
            {/if}
            <!-- Griff der Spaltenbreite: fokussierbarer Trenner mit Wert (ARIA separator), Pfeile ändern die Breite -->
            {#if !col.grow}
              <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
              <span
                role="separator"
                aria-orientation="vertical"
                aria-label="Breite {col.label}"
                aria-valuenow={widths[col.key]}
                tabindex="0"
                onpointerdown={(e) => startResize(e, col)}
                ondblclick={() => (widths[col.key] = col.width ?? DEFAULT_WIDTH)}
                onkeydown={(e) => resizeKey(e, col)}
                class="absolute top-0 right-0 z-1 h-full w-[5px] cursor-col-resize touch-none outline-none hover:bg-at-rand-stark focus-visible:bg-at-text-3"
              ></span>
            {/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each sorted as row, r (idOf(row, r))}
        {#if isRow}
          {@const id = idOf(row, r)}
          {@const on = selected.includes(id)}
          <tr
            data-zeile={id}
            aria-selected={on}
            tabindex={id === currentRow ? 0 : -1}
            onclick={(e) => clickRow(e, id)}
            ondblclick={() => onopen?.(id)}
            oncontextmenu={() => oncontextrow(id)}
            onkeydown={(e) => onrowkey(e, id)}
            onfocus={() => (focusId = id)}
            class={['cursor-default outline-none', on ? [ROW_SELECTED, FOCUS_SELECTED] : [FOCUS, 'hover:bg-at-hover']]}
          >
            {#if rowNumbers}<th scope="row" class="px-at-l4 text-right font-at-zahl text-at-skala font-normal text-at-text-3">{r + 1}</th>{/if}
            {#each columns as col, c (col.key)}
              {@const value = row[col.key]}
              <td role="gridcell" class={[rowCellCls, ALIGN[cellAlignOf(row, col, r, c)], col.numeric && 'font-at-zahl text-at-status text-at-text-2 tabular-nums', cellClass?.(row, col, r, c)]}>
                {#if cell}{@render cell({ row, col, value, text: fmt(value, col), r, c, active: id === currentRow, selected: on })}{:else}{fmt(value, col)}{/if}
              </td>
            {/each}
          </tr>
        {:else}
          {@const rowOn = range.r0 <= r && r <= range.r1}
          <tr>
            {#if rowNumbers}
              <th
                scope="row"
                onclick={(e) => pickRow(r, e.shiftKey)}
                class={['sticky left-0 z-1 h-[calc(1.25rem*var(--at-faktor))] cursor-pointer bg-at-lineal-grund px-at-l4 text-right text-at-skala font-normal shadow-[inset_-1px_-1px_0_var(--at-rand)] hover:text-at-text', rowOn ? 'text-at-text' : 'text-at-text-3']}
              >{r + 1}</th>
            {/if}
            {#each columns as col, c (col.key)}
              {@const isActive = active.r === r && active.c === c}
              {@const isEditing = editing?.r === r && editing?.c === c}
              {@const on = inRange(r, c)}
              {@const value = row[col.key]}
              {@const text = fmt(value, col)}
              {@const align = ALIGN[cellAlignOf(row, col, r, c)]}
              <td
                data-zelle="{r}-{c}"
                role="gridcell"
                aria-selected={on}
                aria-readonly={canEdit(col) ? undefined : 'true'}
                tabindex={isActive && !isEditing ? 0 : -1}
                onclick={(e) => !isEditing && pick(r, c, e.shiftKey)}
                ondblclick={() => canEdit(col) && edit(r, c)}
                onkeydown={oncellkey}
                title={cell || isEditing ? undefined : text}
                class={[
                  cellCls,
                  align,
                  col.numeric && 'tabular-nums',
                  cellClass?.(row, col, r, c),
                  isEditing ? [CELL_EDITING, 'p-0'] : isActive ? CELL_ACTIVE_OVER : on ? CELL_SELECTED_OVER : '',
                ]}
              >
                {#if isEditing && editing}
                  <input
                    bind:this={input}
                    value={editing.text}
                    oninput={(e) => {
                      typed = e.currentTarget.value;
                      if (editing) editing = { ...editing, text: typed };
                    }}
                    aria-label="{col.label}, Zeile {r + 1}"
                    onkeydown={oneditkey}
                    onblur={commit}
                    class={[BARE_INPUT, 'block size-full px-at-l6 font-[inherit] text-[length:inherit] font-semibold', align]}
                  />
                {:else if cell}
                  {@render cell({ row, col, value, text, r, c, active: isActive, selected: on })}
                {:else}
                  {text}
                {/if}
              </td>
            {/each}
          </tr>
        {/if}
      {/each}
    </tbody>
  </table>
  {#if !sorted.length}
    <p class="sticky left-0 m-0 px-at-l8 py-at-l6 text-at-status text-at-text-3">{empty}</p>
  {/if}
  {#if lasso}
    <span
      aria-hidden="true"
      class={LASSO}
      style="left: {Math.min(lasso.x0, lasso.x1)}px; top: {Math.min(lasso.y0, lasso.y1)}px; width: {Math.abs(lasso.x1 - lasso.x0)}px; height: {Math.abs(lasso.y1 - lasso.y0)}px"
    ></span>
  {/if}
</div>
