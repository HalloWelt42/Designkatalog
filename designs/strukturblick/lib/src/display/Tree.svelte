<script>
  import { rolleInBereich } from '../helpers/scroll.js';
  // strukturblick/tree - Baum (Vorgabe C1): Dokument als Zeilen mit Typmarken, Klappen, Hinweismarken und gewählter Zeile.
  // Werkzeugzeile: links eigene Werkzeuge (Snippet tools, etwa das Suchfeld), bei einer Suche die Treffernavigation
  // "Treffer 1 von 7", rechts die Ebenenwahl 1 2 3 4 Alle (klappt alle Zweige bis zur Tiefe auf).
  // query markiert Treffer in Schlüsseln und Werten (Zweitfarbe weich, Fundstelle markiert) und klappt ihre Eltern auf.
  // hints setzt Hinweismarken je Pfad, onastable zeigt bei gleich aufgebauten Listen den Knopf "Als Tabelle".
  // Tastatur (role tree): Pfeil ab und auf wählen, Pos1 und Ende, Pfeil rechts klappt auf oder geht ins erste Kind,
  // Pfeil links klappt zu oder springt zum Elternknoten, Enter ruft onactivate, Leertaste wählt.
  import { SvelteSet } from 'svelte/reactivity';
  import { untrack, tick } from 'svelte';
  import TreeRow from './TreeRow.svelte';
  import HintBadge from './HintBadge.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';
  import { typeOf, isContainer, jqPath, describe, preview, literal, isUniform } from './values.js';

  /**
   * @typedef {{ kind?: 'pattern' | 'suggestion' | 'changed' | 'valid' | 'stale' | 'problem' | 'target', label?: string, title?: string }} Hint
   * @type {{
   *   data: any, label?: string, level?: '1' | '2' | '3' | '4' | 'all', selected?: string, query?: string,
   *   hints?: Record<string, Hint[]>, levels?: boolean, onastable?: (path: string) => void,
   *   onactivate?: (path: string, value: any) => void, onselect?: (path: string, value: any) => void,
   *   tools?: import('svelte').Snippet, class?: string, bodyClass?: string
   * }}
   */
  let {
    data,
    label = 'Dokument',
    level = $bindable('3'),
    selected = $bindable(''),
    query = '',
    hints = {},
    levels = true,
    onastable,
    onactivate,
    onselect,
    tools,
    class: className = '',
    bodyClass = '',
  } = $props();

  const uid = $props.id();
  const open = new SvelteSet();

  /** Alle Behälter bis zur gewählten Tiefe aufklappen */
  function applyLevel(lvl) {
    open.clear();
    const max = lvl === 'all' ? Infinity : Number(lvl);
    const walk = (v, segs, depth) => {
      if (!isContainer(v) || depth >= max) return;
      open.add(jqPath(segs));
      for (const [k, child] of Object.entries(v)) walk(child, [...segs, Array.isArray(v) ? Number(k) : k], depth + 1);
    };
    walk(data, [], 0);
  }
  $effect.pre(() => applyLevel(level));

  /** Eltern der gewählten Zeile aufklappen, damit die Auswahl sichtbar ist (auch wenn sie von außen kommt) */
  $effect.pre(() => {
    const target = selected;
    if (!target) return;
    const walk = (v, segs) => {
      if (!isContainer(v)) return;
      const path = jqPath(segs);
      if (path !== target && (segs.length === 0 || target.startsWith(path))) {
        const next = target.charAt(path.length);
        if (segs.length === 0 || next === '.' || next === '[') {
          open.add(path);
          for (const [k, child] of Object.entries(v)) walk(child, [...segs, Array.isArray(v) ? Number(k) : k]);
        }
      }
    };
    walk(data, []);
  });

  /** Pfade aller Treffer im ganzen Dokument, ihre Eltern werden aufgeklappt */
  const needle = $derived(query.trim().toLowerCase());
  const matchPaths = $derived.by(() => {
    const found = new Map();
    if (!needle) return found;
    const walk = (v, segs) => {
      const last = segs[segs.length - 1];
      const keyHit = typeof last === 'string' && last.toLowerCase().includes(needle);
      const valueHit = !isContainer(v) && literal(v).toLowerCase().includes(needle);
      if (keyHit || valueHit) found.set(jqPath(segs), segs);
      if (isContainer(v)) for (const [k, child] of Object.entries(v)) walk(child, [...segs, Array.isArray(v) ? Number(k) : k]);
    };
    walk(data, []);
    return found;
  });
  $effect.pre(() => {
    // jeden Elternpfad eines Treffers aufklappen
    for (const segs of matchPaths.values()) for (let i = 0; i < segs.length; i++) open.add(jqPath(segs.slice(0, i)));
  });

  /** Sichtbare Zeilen in Dokumentreihenfolge */
  const rows = $derived.by(() => {
    const out = [];
    const walk = (v, segs, depth, parent) => {
      const path = jqPath(segs);
      const container = isContainer(v);
      const isOpen = container && open.has(path);
      const last = segs.length ? segs[segs.length - 1] : null;
      out.push({
        path,
        parent,
        depth,
        label: last,
        root: !segs.length,
        type: typeOf(v),
        container,
        open: isOpen,
        value: container ? undefined : literal(v),
        info: container ? (isOpen || Array.isArray(v) ? describe(v) : preview(v)) : undefined,
        uniform: container && isUniform(v),
        raw: v,
      });
      if (isOpen) for (const [k, child] of Object.entries(v)) walk(child, [...segs, Array.isArray(v) ? Number(k) : k], depth + 1, path);
    };
    walk(data, [], 0, null);
    return out;
  });

  const hitRows = $derived(rows.filter((r) => matchPaths.has(r.path)));
  const hitIndex = $derived(hitRows.findIndex((r) => r.path === selected));
  const rowId = (path) => `${uid}-${rows.findIndex((r) => r.path === path)}`;

  let body = $state();

  /** Beim Einhängen die gewählte Zeile in die Mitte des Rollfelds holen, ohne die Seite zu rollen */
  $effect(() => {
    if (!body) return;
    const path = untrack(() => selected);
    if (!path) return;
    tick().then(() => {
      const row = body?.querySelector(`[id="${untrack(() => rowId(path))}"]`);
      if (row) body.scrollTop = Math.max(0, row.offsetTop - body.clientHeight / 2);
    });
  });

  /** @param {typeof rows[number]} row */
  function choose(row) {
    if (!row) return;
    selected = row.path;
    onselect?.(row.path, row.raw);
    queueMicrotask(() => rolleInBereich(body?.querySelector(`[id="${rowId(row.path)}"]`)));
  }

  function toggle(row) {
    if (open.has(row.path)) open.delete(row.path);
    else open.add(row.path);
  }

  function jumpHit(step) {
    if (!hitRows.length) return;
    const next = hitIndex === -1 ? (step > 0 ? 0 : hitRows.length - 1) : (hitIndex + step + hitRows.length) % hitRows.length;
    choose(hitRows[next]);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const index = Math.max(0, rows.findIndex((r) => r.path === selected));
    const row = rows[index];
    const handled = {
      ArrowDown: () => choose(rows[Math.min(rows.length - 1, index + (selected ? 1 : 0))]),
      ArrowUp: () => choose(rows[Math.max(0, index - 1)]),
      Home: () => choose(rows[0]),
      End: () => choose(rows[rows.length - 1]),
      ArrowRight: () => (row.container && !row.open ? toggle(row) : row.open && choose(rows[index + 1])),
      ArrowLeft: () => (row.open ? toggle(row) : row.parent !== null && choose(rows.find((r) => r.path === row.parent))),
      Enter: () => onactivate?.(row.path, row.raw),
      ' ': () => choose(row),
    }[event.key];
    if (!handled) return;
    event.preventDefault();
    handled();
  }

  const levelOptions = [
    { value: '1', label: '1', mono: true },
    { value: '2', label: '2', mono: true },
    { value: '3', label: '3', mono: true },
    { value: '4', label: '4', mono: true },
    { value: 'all', label: 'Alle' },
  ];
</script>

<div data-el="strukturblick/tree" class={['flex min-h-0 min-w-0 flex-col bg-sb-panel', className]}>
  {#if tools || levels || needle}
    <div class="flex flex-wrap items-center gap-2 bg-sb-panel-2 px-3 py-2 sb-linie-unten">
      {@render tools?.()}
      {#if needle}
        <span class="flex items-center gap-1 text-sb-klein whitespace-nowrap text-sb-text-2" role="group" aria-label="Treffer">
          <IconButton icon="chevron-up" label="Voriger Treffer" size="sm" onclick={() => jumpHit(-1)} disabled={!hitRows.length} />
          <span aria-live="polite">
            {hitRows.length ? `Treffer ${hitIndex === -1 ? '-' : hitIndex + 1} von ${hitRows.length}` : 'Keine Treffer'}
          </span>
          <IconButton icon="chevron-down" label="Nächster Treffer" size="sm" onclick={() => jumpHit(1)} disabled={!hitRows.length} />
        </span>
      {/if}
      {#if levels}
        <Segmented options={levelOptions} bind:value={level} label="Ebenen aufklappen" class="ml-auto" />
      {/if}
    </div>
  {/if}
  <div
    bind:this={body}
    role="tree"
    aria-label={label}
    tabindex="0"
    aria-activedescendant={selected ? rowId(selected) : undefined}
    {onkeydown}
    class={['relative min-h-0 flex-1 overflow-auto pt-2 pb-6 font-sb-mono text-sb-klein', FOCUS_RING_INSET, bodyClass]}
  >
    {#each rows as row, i (row.path)}
      {@const rowHints = hints[row.path] ?? []}
      <TreeRow
        id={`${uid}-${i}`}
        depth={row.depth}
        label={row.label}
        root={row.root}
        type={row.type}
        value={row.value}
        info={row.info}
        container={row.container}
        open={row.open}
        selected={row.path === selected}
        match={matchPaths.has(row.path)}
        query={needle}
        ontoggle={() => toggle(row)}
        onselect={() => choose(row)}
        aside={rowHints.length || (row.uniform && onastable) ? aside : undefined}
      />
      {#snippet aside()}
        {#each rowHints as hint, h (h)}<HintBadge kind={hint.kind} label={hint.label} title={hint.title} />{/each}
        {#if row.uniform && onastable}
          <Button variant="quiet" size="sm" icon="table" class="font-sb" onclick={(e) => (e.stopPropagation(), onastable(row.path))}>Als Tabelle</Button>
        {/if}
      {/snippet}
    {/each}
  </div>
</div>
