<script>
  // dateiregie/preview-table - Vorschau alt/neu (Vorgabe D4, Kartenform 5.3): Liste "Vorschau" mit Segment im Kopf
  // (Alle, Bereit, Gleich, Konflikte, Ausgelassen mit Zahl; Teile ohne Zeilen gesperrt; wird der gewählte leer, springt
  // die Ansicht auf Alle). Tabelle mit Haken "Einbeziehen", Art, Name und Prüfung (28 %).
  // Eine Namensspalte: oben der bisherige Name leiser, darunter der neue; bleibt er gleich oder ist die Zeile
  // ausgelassen, steht er nur einmal da (ausgelassen leise). Der Stift öffnet das Feld an Ort und Stelle (28 px) und
  // markiert den Namen ohne Endung; Enter oder Verlassen übernimmt, Esc verwirft. Nach einer Änderung von Hand
  // erscheinen das Schildchen "Von Hand" und ein Knopf, der wieder den Namen der Regel nimmt.
  // Prüfung: Zustand und bei Konflikt die Meldung klein darunter. Unter 704 px Feldbreite Karten statt Tabelle.
  import FileKindBadge from './FileKindBadge.svelte';
  import StateBadge from './StateBadge.svelte';
  import ListPanel from './ListPanel.svelte';
  import DataTable from '../content/DataTable.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Checkbox from '../forms/Checkbox.svelte';
  import Input from '../forms/Input.svelte';
  import { endungVon, stammVon } from './format.js';
  import { FILE_ROW, FILE_ROW_IDLE } from './classes.js';

  /**
   * @typedef {{ id: string, old: string, new: string, state: 'bereit' | 'gleich' | 'konflikt' | 'unklar', message?: string,
   *   manual?: boolean, art?: import('../foundations/arten.js').Art }} Row
   * @type {{
   *   rows: Row[], included?: string[], filter?: 'alle' | 'bereit' | 'gleich' | 'konflikt' | 'ausgelassen',
   *   onrename?: (id: string, name: string) => void, onreset?: (id: string) => void,
   *   form?: 'auto' | 'tabelle' | 'karten', maxHeight?: 'none' | 'sm' | 'md', class?: string
   * }}
   */
  let { rows, included = $bindable([]), filter = $bindable('alle'), onrename, onreset, form = 'auto', maxHeight = 'md', class: className = '' } = $props();

  const KARTEN_UNTER = 704;
  let width = $state(0);
  /** @type {string | null} */
  let editing = $state(null);
  let draft = $state('');
  /** @type {HTMLInputElement | null} */
  let field = $state(null);

  const cards = $derived(form === 'karten' || (form === 'auto' && width > 0 && width < KARTEN_UNTER));
  const on = $derived(new Set(included));
  const status = (/** @type {Row} */ r) => (on.has(r.id) ? r.state : 'ausgelassen');
  const counts = $derived.by(() => {
    const c = { alle: rows.length, bereit: 0, gleich: 0, konflikt: 0, ausgelassen: 0 };
    for (const r of rows) {
      const s = status(r);
      if (s === 'unklar') c.konflikt++;
      else c[s]++;
    }
    return c;
  });
  const matches = (/** @type {Row} */ r) => filter === 'alle' || status(r) === filter || (filter === 'konflikt' && status(r) === 'unklar');
  const visible = $derived(rows.filter(matches));
  const allOn = $derived(rows.length > 0 && rows.every((r) => on.has(r.id)));
  const someOn = $derived(!allOn && rows.some((r) => on.has(r.id)));
  const off = $derived(rows.filter((r) => !on.has(r.id)).map((r) => r.id));
  const byId = $derived(new Map(rows.map((r) => [r.id, r])));

  // Wird der gewählte Teil leer, springt die Ansicht auf Alle
  $effect(() => {
    if (filter !== 'alle' && counts[filter] === 0) filter = 'alle';
  });
  // Feld an Ort und Stelle: Name ohne Endung markieren
  $effect(() => {
    if (field && editing) {
      field.focus();
      field.setSelectionRange(0, stammVon(draft).length);
    }
  });

  const options = $derived([
    { value: 'alle', label: 'Alle', count: counts.alle },
    { value: 'bereit', label: 'Bereit', count: counts.bereit, disabled: !counts.bereit },
    { value: 'gleich', label: 'Gleich', count: counts.gleich, disabled: !counts.gleich },
    { value: 'konflikt', label: 'Konflikte', count: counts.konflikt, disabled: !counts.konflikt },
    { value: 'ausgelassen', label: 'Ausgelassen', count: counts.ausgelassen, disabled: !counts.ausgelassen },
  ]);

  const columns = [
    { key: 'wahl', label: 'Einbeziehen', width: 'wahl', custom: true },
    { key: 'art', label: 'Art', width: 'art' },
    { key: 'name', label: 'Name' },
    { key: 'pruefung', label: 'Prüfung', width: '28%' },
  ];

  /** @param {string} id @param {boolean} value */
  function include(id, value) {
    included = value ? [...new Set([...included, id])] : included.filter((i) => i !== id);
  }
  /** @param {Row} row */
  function edit(row) {
    draft = row.new;
    editing = row.id;
  }
  function commit() {
    if (editing === null) return;
    const id = editing;
    editing = null;
    const row = byId.get(id);
    if (row && draft.trim() && draft !== row.new) onrename?.(id, draft.trim());
  }
  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      commit();
    } else if (event.key === 'Escape') {
      // verwerfen, ohne eine laufende Anfrage abzubrechen
      event.stopPropagation();
      editing = null;
    }
  }

  /** @param {HTMLElement} node */
  function measure(node) {
    const observer = new ResizeObserver(([entry]) => (width = entry.contentRect.width));
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }
</script>

{#snippet names(/** @type {Row} */ row, /** @type {'md' | 'lg'} */ size)}
  {@const isOff = !on.has(row.id)}
  {#if editing === row.id}
    {#if row.old !== row.new}<div class="mb-0.5 text-dr-text-2 dr-umbruch">{row.old}</div>{/if}
    <Input size="sm" bind:value={draft} bind:ref={field} aria-label="Neuer Name für {row.old}" onblur={commit} {onkeydown} />
  {:else if isOff || row.old === row.new}
    <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1">
      <span class={['dr-umbruch', isOff && 'text-dr-text-3']}>{row.old}</span>
      {#if !isOff}<IconButton label="Namen von Hand ändern: {row.old}" icon="pen" variant="quiet" {size} onclick={() => edit(row)} />{/if}
    </div>
  {:else}
    <div class="mb-0.5 text-dr-text-2 dr-umbruch">{row.old}</div>
    <div class="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-1">
      <span class="text-dr-text dr-umbruch">{row.new}</span>
      <IconButton label="Namen von Hand ändern: {row.old}" icon="pen" variant="quiet" {size} onclick={() => edit(row)} />
      {#if row.manual}<IconButton label="Wieder den Namen der Regel nehmen" icon="rotate-left" variant="quiet" {size} onclick={() => onreset?.(row.id)} />{/if}
    </div>
  {/if}
{/snippet}

{#snippet check(/** @type {Row} */ row)}
  {@const s = status(row)}
  <div class="grid justify-items-start gap-0.5">
    <div class="flex flex-wrap gap-1">
      <StateBadge state={s} />
      {#if row.manual && s !== 'ausgelassen'}<StateBadge state="hand" />{/if}
    </div>
    {#if row.message && s !== 'ausgelassen'}<small class="text-dr-marke text-dr-text-2">{row.message}</small>{/if}
  </div>
{/snippet}

{#snippet headCell()}
  <Checkbox checked={allOn} indeterminate={someOn} disabled={!rows.length} label="Alle einbeziehen oder alle auslassen" onchange={(value) => (included = value ? rows.map((r) => r.id) : [])} />
{/snippet}

{#snippet cell(/** @type {any} */ r, /** @type {any} */ column)}
  {@const row = byId.get(r.id)}
  {#if row}
    {#if column.key === 'wahl'}
      <Checkbox touch checked={on.has(row.id)} label="Einbeziehen: {row.old}" onchange={(value) => include(row.id, value)} />
    {:else if column.key === 'art'}
      <FileKindBadge ending={endungVon(row.old)} art={row.art} />
    {:else if column.key === 'name'}
      {@render names(row, 'sm')}
    {:else}
      {@render check(row)}
    {/if}
  {/if}
{/snippet}

<div data-el="dateiregie/preview-table" use:measure class={['min-w-0', className]}>
  <ListPanel title="Vorschau" label="Vorschau der neuen Namen">
    {#snippet tools()}
      <Segmented size="sm" label="Zeilen zeigen" bind:value={filter} {options} />
    {/snippet}
    {#if cards}
      <div class={['relative overflow-auto', maxHeight === 'md' ? 'max-h-96' : maxHeight === 'sm' ? 'max-h-60' : '']} tabindex="-1">
        <div class="flex items-center gap-2 border-b border-dr-rand px-3 py-1.5">
          {@render headCell()}
          <span class="text-dr-marke text-dr-text-2">Alle einbeziehen</span>
        </div>
        <ul class="m-0 list-none p-0" aria-label="Vorschau">
          {#each visible as row (row.id)}
            <li class={[FILE_ROW, FILE_ROW_IDLE, 'items-start text-dr-klein']}>
              <span class="grid place-items-center pt-0.5">
                <Checkbox touch checked={on.has(row.id)} label="Einbeziehen: {row.old}" onchange={(value) => include(row.id, value)} />
              </span>
              <span class="grid min-w-0 gap-1.5">{@render names(row, 'lg')}{@render check(row)}</span>
              <FileKindBadge ending={endungVon(row.old)} art={row.art} />
            </li>
          {/each}
        </ul>
      </div>
    {:else}
      <DataTable {columns} rows={visible} caption="Vorschau der neuen Namen mit Prüfung" {off} minWidth="vergleich" framed={false} {maxHeight} {cell} {headCell} />
    {/if}
  </ListPanel>
</div>
