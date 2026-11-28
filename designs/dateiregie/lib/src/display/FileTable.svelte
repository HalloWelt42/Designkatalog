<script>
  // dateiregie/file-table - Dateiliste (Vorgabe C7, Kartenform 5.3): Liste mit Tabellenkopf ("Ablage: 30 Dateien",
  // Segment Alle/Keine/Umkehren für die gezeigten Zeilen, Haken "Nur Auswahl"), darunter die Tabelle mit Haken 44 px,
  // Art 100 px, Name, Größe 104 px rechtsbündig, Geändert 140 px in Chakra Petch und Grund 22 %.
  // Sortierung über die Köpfe (Name und Art beginnen aufsteigend, Größe und Datum absteigend, Pfeil hinter dem Wort,
  // natürliche Reihenfolge). Kopfhaken für die gezeigten Zeilen, teilweise; Umschalt-Klick setzt einen Bereich ab dem
  // letzten Haken. Gewählte Zeile weicher Akzent, Name 600. Unter 704 px Feldbreite (form auto) oder mit form karten
  // je Datei eine Zeile: Haken-Tippfläche, Name, darunter Größe · Datum und Grund, rechts das Art-Schildchen;
  // die Sortierung steht dann als Auswahl im Kopf. Lange Listen zeigen erst limit Zeilen und laden beim Rollen nach
  // (Wächterzeile). Leer: Leerzustand mit Ordnersymbol.
  import FileKindBadge from './FileKindBadge.svelte';
  import ListPanel from './ListPanel.svelte';
  import DataTable from '../content/DataTable.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Checkbox from '../forms/Checkbox.svelte';
  import CheckLabel from '../forms/CheckLabel.svelte';
  import Select from '../forms/Select.svelte';
  import EmptyState from '../feedback/EmptyState.svelte';
  import LoadMore from '../feedback/LoadMore.svelte';
  import { ART_BY_ID, artVon } from '../foundations/arten.js';
  import { naturalCompare } from '../content/sort.js';
  import { formatGroesse, formatZeit, endungVon } from './format.js';
  import { FILE_ROW, FILE_ROW_IDLE, FILE_ROW_SELECTED } from './classes.js';

  /**
   * @typedef {{ id: string, name: string, size: number, modified: Date | string | number, reason?: string, art?: import('../foundations/arten.js').Art }} File
   * @typedef {{ key: string, dir: 'asc' | 'desc' }} Sort
   * @type {{
   *   files: File[], folder: string, selected?: string[], onlySelected?: boolean, sort?: Sort,
   *   form?: 'auto' | 'tabelle' | 'karten', limit?: number, step?: number, maxHeight?: 'none' | 'sm' | 'md',
   *   showReason?: boolean, emptyTitle?: string, emptyText?: string, class?: string
   * }}
   */
  let {
    files,
    folder,
    selected = $bindable([]),
    onlySelected = $bindable(false),
    sort = $bindable({ key: 'name', dir: 'asc' }),
    form = 'auto',
    limit = 200,
    step = 200,
    maxHeight = 'md',
    showReason = true,
    emptyTitle = 'Keine sichtbaren Dateien in diesem Ordner',
    emptyText = 'Unsichtbare Dateien und Verweise zeigt die Liste nicht.',
    class: className = '',
  } = $props();

  const KARTEN_UNTER = 704;
  let width = $state(0);
  let shown = $state(limit);
  /** @type {number | null} */
  let lastIndex = null;
  let shift = false;

  const cards = $derived(form === 'karten' || (form === 'auto' && width > 0 && width < KARTEN_UNTER));
  const selectedSet = $derived(new Set(selected));
  const ending = (/** @type {File} */ f) => endungVon(f.name);
  const kind = (/** @type {File} */ f) => f.art ?? artVon(ending(f));

  /** Vergleichswert je Spalte */
  const value = (/** @type {File} */ f, /** @type {string} */ key) =>
    key === 'groesse' ? f.size : key === 'zeit' ? new Date(f.modified).getTime() : key === 'art' ? `${ART_BY_ID[kind(f)].name} ${ending(f)}` : f.name;

  const sorted = $derived.by(() => {
    const factor = sort.dir === 'asc' ? 1 : -1;
    return [...files].sort((a, b) => factor * naturalCompare(value(a, sort.key), value(b, sort.key)));
  });
  const filtered = $derived(onlySelected ? sorted.filter((f) => selectedSet.has(f.id)) : sorted);
  const visible = $derived(filtered.slice(0, shown));
  const remaining = $derived(Math.max(0, filtered.length - visible.length));
  const allOn = $derived(visible.length > 0 && visible.every((f) => selectedSet.has(f.id)));
  const someOn = $derived(!allOn && visible.some((f) => selectedSet.has(f.id)));
  const title = $derived(onlySelected ? `${folder}: ${selected.length.toLocaleString('de-DE')} ausgewählt` : `${folder}: ${files.length.toLocaleString('de-DE')} Dateien`);

  const columns = $derived([
    { key: 'wahl', label: 'Haken', width: 'wahl', custom: true },
    { key: 'art', label: 'Art', width: 'art', sortable: true, kind: 'text' },
    { key: 'name', label: 'Name', sortable: true, kind: 'name' },
    { key: 'groesse', label: 'Größe', width: 'zahl', sortable: true, kind: 'zahl' },
    { key: 'zeit', label: 'Geändert', width: 'zeit', sortable: true, kind: 'zeit' },
    ...(showReason ? [{ key: 'grund', label: 'Grund', width: '22%', kind: 'grund' }] : []),
  ]);

  const SORTS = [
    { value: 'name:asc', label: 'Name aufsteigend' },
    { value: 'name:desc', label: 'Name absteigend' },
    { value: 'art:asc', label: 'Art aufsteigend' },
    { value: 'groesse:desc', label: 'Größe absteigend' },
    { value: 'groesse:asc', label: 'Größe aufsteigend' },
    { value: 'zeit:desc', label: 'Geändert, neueste zuerst' },
    { value: 'zeit:asc', label: 'Geändert, älteste zuerst' },
  ];
  let sortChoice = $derived(`${sort.key}:${sort.dir}`);

  /** @param {string[]} ids @param {boolean} on */
  function set(ids, on) {
    const next = new Set(selected);
    for (const id of ids) on ? next.add(id) : next.delete(id);
    selected = [...next];
  }
  /** @param {File} file @param {boolean} on */
  function toggle(file, on) {
    const index = visible.findIndex((f) => f.id === file.id);
    if (shift && lastIndex !== null && lastIndex !== index) {
      const [a, b] = lastIndex < index ? [lastIndex, index] : [index, lastIndex];
      set(visible.slice(a, b + 1).map((f) => f.id), on);
    } else set([file.id], on);
    lastIndex = index;
    shift = false;
  }
  /** @param {string} action */
  function bulk(action) {
    const ids = visible.map((f) => f.id);
    if (action === 'alle') set(ids, true);
    else if (action === 'keine') set(ids, false);
    else selected = [...selected.filter((id) => !ids.includes(id)), ...ids.filter((id) => !selectedSet.has(id))];
  }
  /** @param {Sort} next */
  function onsort(next) {
    sort = next;
  }
  /** @param {string} choice */
  function chooseSort(choice) {
    const [key, dir] = choice.split(':');
    sort = { key, dir: /** @type {'asc' | 'desc'} */ (dir) };
  }
  const more = () => (shown += step);
  const byId = $derived(new Map(files.map((f) => [f.id, f])));

  /** @param {HTMLElement} node */
  function measure(node) {
    const observer = new ResizeObserver(([entry]) => (width = entry.contentRect.width));
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }
</script>

{#snippet headCell()}
  <Checkbox checked={allOn} indeterminate={someOn} disabled={!visible.length} label="Alle gezeigten Dateien anhaken oder alle Haken entfernen" onchange={(on) => set(visible.map((f) => f.id), on)} />
{/snippet}

{#snippet cell(/** @type {any} */ row, /** @type {any} */ column)}
  {@const file = byId.get(row.id)}
  {#if file}
    {#if column.key === 'wahl'}
      <Checkbox touch checked={selectedSet.has(file.id)} label="Auswählen: {file.name}" onclick={(/** @type {MouseEvent} */ e) => (shift = e.shiftKey)} onchange={(on) => toggle(file, on)} />
    {:else if column.key === 'art'}
      <FileKindBadge ending={ending(file)} art={file.art} />
    {:else if column.key === 'name'}
      {file.name}
    {:else if column.key === 'groesse'}
      {formatGroesse(file.size)}
    {:else if column.key === 'zeit'}
      {formatZeit(file.modified)}
    {:else if column.key === 'grund'}
      {file.reason ?? ''}
    {/if}
  {/if}
{/snippet}

{#snippet foot(/** @type {number} */ span)}
  {#if remaining > 0}<LoadMore remaining={remaining} colspan={span} onload={more} />{/if}
{/snippet}

<div data-el="dateiregie/file-table" use:measure class={['min-w-0', className]}>
  <ListPanel {title} label="Dateien im Ordner">
    {#snippet tools()}
      {#if cards && files.length}
        <Select options={SORTS} value={sortChoice} onchange={chooseSort} size="sm" block={false} aria-label="Sortieren" class="min-w-[13rem]" />
      {/if}
      <Segmented
        role="group"
        size="sm"
        label="Haken der gezeigten Dateien"
        options={[{ value: 'alle', label: 'Alle' }, { value: 'keine', label: 'Keine' }, { value: 'umkehren', label: 'Umkehren' }]}
        onaction={bulk}
      />
      <CheckLabel bind:checked={onlySelected}>Nur Auswahl</CheckLabel>
    {/snippet}

    {#if !files.length}
      <EmptyState title={emptyTitle}>{emptyText}</EmptyState>
    {:else if !filtered.length}
      <EmptyState title="Noch nichts ausgewählt" icon="folder-open">Endung anklicken, Text eingeben oder Dateien anhaken.</EmptyState>
    {:else if cards}
      <div class={['relative overflow-auto', maxHeight === 'md' ? 'max-h-96' : maxHeight === 'sm' ? 'max-h-60' : '']} tabindex="-1">
        <div class="flex items-center gap-2 border-b border-dr-rand px-3 py-1.5">
          <Checkbox checked={allOn} indeterminate={someOn} label="Alle gezeigten Dateien anhaken oder alle Haken entfernen" onchange={(on) => set(visible.map((f) => f.id), on)} />
          <span class="text-dr-marke text-dr-text-2">Alle gezeigten</span>
        </div>
        <ul class="m-0 list-none p-0" aria-label="Dateien">
          {#each visible as file (file.id)}
            {@const on = selectedSet.has(file.id)}
            <li class={[FILE_ROW, on ? FILE_ROW_SELECTED : FILE_ROW_IDLE]}>
              <span class="grid place-items-center">
                <Checkbox touch checked={on} label="Auswählen: {file.name}" onclick={(/** @type {MouseEvent} */ e) => (shift = e.shiftKey)} onchange={(c) => toggle(file, c)} />
              </span>
              <span class="grid min-w-0 gap-0.5">
                <span class={['text-dr-klein text-dr-text dr-umbruch', on && 'font-semibold']}>{file.name}</span>
                <span class="text-dr-marke text-dr-text-2"><span class="dr-zahl whitespace-nowrap">{formatGroesse(file.size)}</span> · <span class="dr-zahl whitespace-nowrap">{formatZeit(file.modified)}</span></span>
                {#if showReason && file.reason}<span class="text-dr-marke text-dr-text-2">{file.reason}</span>{/if}
              </span>
              <FileKindBadge ending={ending(file)} art={file.art} />
            </li>
          {/each}
        </ul>
        {#if remaining > 0}<LoadMore as="block" {remaining} onload={more} />{/if}
      </div>
    {:else}
      <DataTable
        {columns}
        rows={visible}
        caption="Dateien im Ordner mit Auswahl und Grund"
        {sort}
        {onsort}
        {selected}
        minWidth="dateien"
        framed={false}
        {maxHeight}
        {cell}
        {headCell}
        {foot}
      />
    {/if}
  </ListPanel>
</div>
