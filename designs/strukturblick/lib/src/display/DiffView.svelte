<script>
  // strukturblick/diff-view - Vergleich zweier Dokumente (Vorgabe C8): beide Seiten in einem gemeinsamen Raster, damit
  // gleiche Zeilen auf gleicher Höhe stehen; die 2 px Lücke zeigt --sb-rand-1. Köpfe: Vorher in der Zweitfarbe, Jetzt im
  // Akzent, je mit 3 px Strich unten, Name und Nebenangabe. Zellen: changed (Ton über der Fläche, Vorher-Wert rot und
  // Nachher-Wert grün hinterlegt), added, removed, auf der Gegenseite leer (Schraffur). Gleiche Teile stehen über beide
  // Seiten als eingelassene Falte; ein Klick klappt sie auf. marked setzt den Akzentrahmen auf das Sprungziel.
  // Zeilen bekommen die Syntaxfarben von JSON, Einrückung 1,5ch je Ebene.
  import { SvelteSet } from 'svelte/reactivity';
  import Badge from './Badge.svelte';
  import Icon from '../foundations/Icon.svelte';
  import Code from '../content/Code.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ text: string, value?: string }} Side
   * @typedef {{ id?: string, level?: number, left?: Side | null, right?: Side | null, tone?: 'changed' | 'added' | 'removed',
   *   fold?: string, rows?: Row[] }} Row
   * @type {{ before: { name: string, note?: string }, after: { name: string, note?: string }, rows: Row[], marked?: string,
   *   label?: string, class?: string }}
   */
  let { before, after, rows, marked = '', label = 'Vergleich', class: className = '' } = $props();

  const opened = new SvelteSet();
  // Ton liegt als Bild über der deckenden Fläche (--an-ton über --flaeche-panel)
  const tones = {
    changed: 'bg-[linear-gradient(var(--sb-diff-geaendert),var(--sb-diff-geaendert))]',
    added: 'bg-[linear-gradient(var(--sb-diff-hinzu),var(--sb-diff-hinzu))]',
    removed: 'bg-[linear-gradient(var(--sb-diff-weg),var(--sb-diff-weg))]',
  };

  /** Falten durch ihre Zeilen ersetzen, wenn sie offen sind */
  const flat = $derived.by(() => {
    const out = [];
    rows.forEach((row, i) => {
      const key = row.id ?? `z${i}`;
      if (row.fold && opened.has(key)) out.push(...(row.rows ?? []).map((r, j) => ({ ...r, id: r.id ?? `${key}-${j}` })));
      else out.push({ ...row, id: key });
    });
    return out;
  });

  /** Zeile zerlegen: der Wert (value) wird als Vorher- oder Nachher-Wert hinterlegt */
  const split = (side) => {
    if (!side?.value) return [side?.text ?? ''];
    const at = side.text.indexOf(side.value);
    return at === -1 ? [side.text] : [side.text.slice(0, at), side.value, side.text.slice(at + side.value.length)];
  };
</script>

{#snippet cell(side, row, which)}
  {@const parts = split(side)}
  <div
    id={which === 'right' ? row.id : undefined}
    class={[
      'flex min-h-(--sb-zeile) min-w-0 scroll-mt-(--sb-zeile) items-center overflow-hidden bg-sb-panel pr-3 font-sb-mono text-sb-klein whitespace-nowrap',
      side === null ? 'sb-schraffur' : row.tone && tones[row.tone],
      row.id === marked && 'shadow-[inset_0_0_0_2px_var(--sb-akzent-flaeche)]',
    ]}
    style:padding-left={`calc(0.75rem + ${row.level ?? 0} * 1.5ch)`}
  >
    {#if side}
      <span class="truncate">
        <Code bare lang="json" text={parts[0]} />{#if parts.length > 1}<span
            class={['px-1', which === 'left' ? 'bg-sb-diff-weg' : 'bg-sb-diff-hinzu']}><Code bare lang="json" text={parts[1]} /></span
          ><Code bare lang="json" text={parts[2]} />{/if}
      </span>
    {:else}
      <span class="sb-nur-vorleser">fehlt auf dieser Seite</span>
    {/if}
  </div>
{/snippet}

<section data-el="strukturblick/diff-view" aria-label={label} class={['flex min-h-0 min-w-0 flex-col bg-sb-panel shadow-[var(--sb-kante),var(--sb-schatten-ruhig)]', className]}>
  <div class="grid shrink-0 grid-cols-2 gap-0.5 bg-sb-rand-1">
    <div class="flex min-h-(--sb-knopf-hoehe) min-w-0 items-center gap-2 bg-sb-panel-2 px-3 text-sb-klein sb-verlauf shadow-[inset_0_-3px_0_var(--sb-zweit)]">
      <Badge tone="second" font="sans">Vorher</Badge><span class="min-w-0 truncate font-semibold">{before.name}</span>
      {#if before.note}<span class="ml-auto whitespace-nowrap text-sb-text-3">{before.note}</span>{/if}
    </div>
    <div class="flex min-h-(--sb-knopf-hoehe) min-w-0 items-center gap-2 bg-sb-panel-2 px-3 text-sb-klein sb-verlauf shadow-[inset_0_-3px_0_var(--sb-akzent-flaeche)]">
      <Badge font="sans">Jetzt</Badge><span class="min-w-0 truncate font-semibold">{after.name}</span>
      {#if after.note}<span class="ml-auto whitespace-nowrap text-sb-text-3">{after.note}</span>{/if}
    </div>
  </div>
  <div class="min-h-0 flex-1 overflow-auto">
    <div class="grid grid-cols-2 gap-x-0.5 bg-sb-rand-1">
      {#each flat as row (row.id)}
        {#if row.fold}
          <button
            type="button"
            aria-expanded="false"
            class={['col-span-2 flex min-h-(--sb-zeile) cursor-pointer items-center gap-2 border-0 bg-sb-mulde text-left text-sb-klein text-sb-text-2 sb-mulde', FOCUS_RING_INSET]}
            style:padding-left={`calc(0.75rem + ${row.level ?? 0} * 1.5ch)`}
            onclick={() => opened.add(row.id)}
          >
            <Icon name="caret-right" class="text-sb-text-3" />{row.fold}
          </button>
        {:else}
          {@render cell(row.left, row, 'left')}
          {@render cell(row.right, row, 'right')}
        {/if}
      {/each}
    </div>
  </div>
</section>
