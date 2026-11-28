<script>
  // strukturblick/diff-list - Unterschiedsliste des Vergleichs (Vorgabe C8, .an-ud): Kopf mit Etikett und Summen als
  // Abzeichen (geändert, hinzu, weg; null leise), Einträge mit Artquadrat (Stift, Plus, Minus), Pfad in Mono und
  // Vorher, Pfeil, Nachher als Wertmarken. Der gewählte Eintrag ist Creme (Dunkel weicher Akzent); Pfeiltasten wandern
  // durch die Liste, Enter und Klick wählen (onselect springt etwa zur Zeile im Vergleich). Fuß mit Abgleichsangabe.
  import Badge from './Badge.svelte';
  import ValueMark from './ValueMark.svelte';
  import Icon from '../foundations/Icon.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ id: string, kind: 'changed' | 'added' | 'removed', path: string, before?: string, after?: string }} Entry
   * @type {{ entries: Entry[], selected?: string, onselect?: (entry: Entry) => void, title?: string,
   *   footer?: import('svelte').Snippet, class?: string }}
   */
  let { entries, selected = $bindable(''), onselect, title = 'Unterschiede', footer, class: className = '' } = $props();

  const kinds = {
    changed: { icon: 'pen', cls: 'bg-sb-warn-weich text-sb-warn', name: 'geändert' },
    added: { icon: 'plus', cls: 'bg-sb-gut-weich text-sb-gut', name: 'hinzu' },
    removed: { icon: 'minus', cls: 'bg-sb-fehler-weich text-sb-fehler', name: 'weg' },
  };
  const sums = $derived({
    changed: entries.filter((e) => e.kind === 'changed').length,
    added: entries.filter((e) => e.kind === 'added').length,
    removed: entries.filter((e) => e.kind === 'removed').length,
  });

  /** @type {HTMLElement[]} */
  const items = [];
  const current = $derived(Math.max(0, entries.findIndex((e) => e.id === selected)));

  function choose(entry) {
    selected = entry.id;
    onselect?.(entry);
  }
  function onkeydown(event, i) {
    const next = rovingIndex(event, i, entries.length, { orientation: 'vertical' });
    if (next === -1) return;
    choose(entries[next]);
    items[next]?.focus();
  }
</script>

<section data-el="strukturblick/diff-list" class={['flex min-h-0 min-w-0 flex-col bg-sb-panel shadow-[var(--sb-kante),var(--sb-schatten-ruhig)]', className]}>
  <div class="grid shrink-0 gap-2 bg-sb-panel-2 p-3 sb-verlauf sb-linie-unten">
    <h3 class="m-0 sb-etikett">{title}</h3>
    <div class="flex flex-wrap gap-2">
      <Badge tone={sums.changed ? 'warn' : 'null'} font="sans">{sums.changed} geändert</Badge>
      <Badge tone={sums.added ? 'good' : 'null'} font="sans">{sums.added} hinzu</Badge>
      <Badge tone={sums.removed ? 'error' : 'null'} font="sans">{sums.removed} weg</Badge>
    </div>
  </div>
  <ul class="m-0 min-h-0 flex-1 list-none overflow-y-auto p-0" role="listbox" aria-label={title}>
    {#each entries as entry, i (entry.id)}
      {@const kind = kinds[entry.kind]}
      <li
        bind:this={items[i]}
        role="option"
        aria-selected={entry.id === selected}
        tabindex={i === current ? 0 : -1}
        onclick={() => choose(entry)}
        onkeydown={(e) => (e.key === 'Enter' || e.key === ' ' ? (e.preventDefault(), choose(entry)) : onkeydown(e, i))}
        class={[
          'grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1 px-3 py-2 sb-linie-unten',
          entry.id === selected ? 'bg-sb-gewaehlt' : 'hover:bg-sb-akzent-weich',
          FOCUS_RING_INSET,
        ]}
      >
        <span class={['row-span-2 inline-flex size-[1.7em] items-center justify-center text-sb-klein', kind.cls]}><Icon name={kind.icon} label={kind.name} /></span>
        <span class="font-sb-mono text-sb-klein [overflow-wrap:anywhere]">{entry.path}</span>
        {#if entry.before !== undefined || entry.after !== undefined}
          <span class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sb-klein">
            {#if entry.before !== undefined}<ValueMark variant="before" value={entry.before} class="max-w-full" />{/if}
            {#if entry.before !== undefined && entry.after !== undefined}<Icon name="arrow-right" class="text-sb-text-3" />{/if}
            {#if entry.after !== undefined}<ValueMark variant="after" value={entry.after} class="max-w-full" />{/if}
          </span>
        {/if}
      </li>
    {/each}
  </ul>
  {#if footer}<div class="shrink-0 px-3 py-2 text-sb-klein text-sb-text-3 sb-linie-oben">{@render footer()}</div>{/if}
</section>
