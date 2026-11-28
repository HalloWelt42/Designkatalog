<script>
  // atelier/code-editor - Code-Editor (Seite Code-Editor, Vorgabe 5.2): ein echtes Eingabefeld (textarea) über der
  // Hervorhebung, Farben aus den Editor-Marken --at-ed-*. Links die Rinne wie das Lineal mit Zeilennummern (echte Nummern,
  // auch bei gefalteten Bereichen), Fehlerzeichen und Faltmarken (fa-caret-down offen, fa-caret-right zu); gefaltete
  // Bereiche zeigen hinter der Kopfzeile die Zahl der verborgenen Zeilen. Die aktuelle Zeile liegt auf --at-ed-zeile mit
  // heller Nummer, die Auswahl auf --at-ed-auswahl. Fehler (diagnostics, bei json zusätzlich die eigene Prüfung) stehen
  // als Zeichen in der Rinne, als Welle unter der Zeile und als Satz am Zeilenende; je Stufe (level fehler, warnung,
  // hinweis) mit eigenem Zeichen und eigener Farbe. Suchtreffer (marks, Stellen im Text) liegen als getönte Fläche
  // über dem Code, der aktuelle Treffer kräftiger. Lange Zeilen brechen nicht um; der Editor rollt in beide Richtungen,
  // die Rinne bleibt stehen. Unten Zeile, Spalte, Sprache und Zahl je Stufe (footer false blendet die Zeile aus).
  // Schnittstelle (bind:this): select(start, end) markiert eine Stelle im Text, gotoLine(line, col) setzt die
  // Schreibmarke, selection() liest Stelle, Zeile, Spalte und markierten Text, focus() gibt den Fokus; gefaltete
  // Bereiche um das Ziel klappen dabei auf, und das Ziel rollt ins Bild.
  // Tastatur: Tippen, Auswahl und Zwischenablage wie in jedem Feld, Tab rückt 2 Leerzeichen ein (Umschalt-Tab aus),
  // Enter übernimmt die Einrückung (nach { oder [ zwei mehr); Esc gibt Tab für einen Schritt frei, damit der Fokus das
  // Feld verlassen kann. Bearbeiten einer gefalteten Kopfzeile klappt sie auf. Fokus zeigt sich als Fläche der Rinne.
  import { tick } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import FileKind from '../display/FileKind.svelte';
  import { SCROLLBARS } from '../data/classes.js';
  import { tokens } from './syntax.js';
  import { bereiche, sichtbar, nachEingabe } from './falten.js';

  /**
   * @typedef {{ line: number, message: string, level?: 'fehler' | 'warnung' | 'hinweis' }} Diagnostic
   * @typedef {{ start: number, end: number, current?: boolean }} Mark
   * @type {{ value?: string, lang?: 'json' | 'js' | 'css' | 'sh' | 'text', label: string, title?: string,
   *   diagnostics?: Diagnostic[], check?: boolean, folded?: number[], marks?: Mark[], footer?: boolean,
   *   onchange?: (value: string) => void, class?: string }}
   */
  let {
    value = $bindable(''),
    lang = 'text',
    label,
    title,
    diagnostics = [],
    check = true,
    folded = $bindable([]),
    marks = [],
    footer = true,
    onchange,
    class: className = '',
  } = $props();

  /** Stufen der Meldungen: Zeichen, Farbe, Welle; Reihenfolge nach Gewicht */
  const LEVELS = {
    fehler: { icon: 'circle-exclamation', text: 'text-at-ed-fehler', wave: 'decoration-at-ed-fehler', one: 'Fehler', many: 'Fehler' },
    warnung: { icon: 'triangle-exclamation', text: 'text-at-warn', wave: 'decoration-at-warn', one: 'Warnung', many: 'Warnungen' },
    hinweis: { icon: 'circle-info', text: 'text-at-info', wave: 'decoration-at-info', one: 'Hinweis', many: 'Hinweise' },
  };
  const WEIGHT = { fehler: 3, warnung: 2, hinweis: 1 };
  /** Fläche der Suchtreffer über dem Code: getönt, der aktuelle kräftiger */
  const MARK = 'bg-[color-mix(in_srgb,var(--at-akzent)_24%,transparent)]';
  const MARK_CURRENT = 'bg-[color-mix(in_srgb,var(--at-akzent)_50%,transparent)]';

  const LANGS = { json: 'JSON', js: 'JavaScript', css: 'CSS', sh: 'Shell', text: 'Text' };
  /** @type {HTMLTextAreaElement} */
  let area;
  /** @type {HTMLElement} */
  let scrollBox;
  /** @type {HTMLElement} */
  let gutter;
  /** @type {HTMLElement} */
  let probe;
  let caret = $state({ line: 0, col: 1 });
  let focused = $state(false);
  let tabFree = false;

  const lines = $derived(value.split('\n'));
  const ranges = $derived(bereiche(lines));
  const foldSet = $derived(new Set(folded.filter((f) => ranges.has(f))));
  const view = $derived(sichtbar(lines, ranges, foldSet));
  const shown = $derived(view.map((v) => lines[v.real]));
  const text = $derived(shown.join('\n'));

  /** Eigene Prüfung für JSON: Zeile des ersten Fehlers, Satz auf Deutsch */
  const own = $derived.by(() => {
    if (!check || lang !== 'json' || !value.trim()) return [];
    try {
      JSON.parse(value);
      return [];
    } catch (e) {
      const msg = String(/** @type {Error} */ (e).message);
      const lc = msg.match(/line (\d+)/);
      const pos = msg.match(/position (\d+)/);
      const line = lc ? +lc[1] : pos ? value.slice(0, +pos[1]).split('\n').length : lines.length;
      return [{ line, message: 'Ungültiges JSON: Komma, Klammer oder Anführungszeichen fehlt', level: 'fehler' }];
    }
  });
  const problems = $derived([...diagnostics, ...own].map((d) => ({ ...d, level: d.level ?? 'fehler' })));
  /** je Zeile (ab 0) die schwerste Meldung */
  const problemAt = $derived.by(() => {
    const map = new Map();
    for (const d of problems) {
      const had = map.get(d.line - 1);
      if (!had || WEIGHT[d.level] > WEIGHT[had.level]) map.set(d.line - 1, d);
    }
    return map;
  });
  const counts = $derived(Object.keys(LEVELS).map((level) => ({ level, n: problems.filter((d) => d.level === level).length })).filter((x) => x.n));

  /** Anfang jeder Zeile im Volltext */
  const starts = $derived.by(() => {
    const out = [0];
    for (let i = 0; i < value.length; i++) if (value[i] === '\n') out.push(i + 1);
    return out;
  });
  /** Zeile (ab 0) und Spalte (ab 0) einer Stelle im Volltext */
  function lineOf(offset) {
    const o = Math.max(0, Math.min(value.length, offset));
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= o) lo = mid;
      else hi = mid - 1;
    }
    return { line: lo, col: o - starts[lo] };
  }

  /** Suchtreffer je echter Zeile als Stücke (Spalte von, bis) */
  const markAt = $derived.by(() => {
    const map = new Map();
    for (const m of marks) {
      const a = lineOf(Math.min(m.start, m.end));
      const b = lineOf(Math.max(m.start, m.end));
      for (let l = a.line; l <= b.line; l++) {
        const from = l === a.line ? a.col : 0;
        const to = l === b.line ? b.col : (lines[l]?.length ?? 0);
        if (to <= from) continue;
        if (!map.has(l)) map.set(l, []);
        map.get(l).push({ from, to, current: !!m.current });
      }
    }
    for (const list of map.values()) list.sort((x, y) => x.from - y.from);
    return map;
  });

  function updateCaret() {
    if (!area) return;
    const before = area.value.slice(0, area.selectionStart);
    const d = before.split('\n').length - 1;
    caret = { line: d, col: before.length - before.lastIndexOf('\n') };
  }

  $effect(() => {
    const onsel = () => document.activeElement === area && updateCaret();
    document.addEventListener('selectionchange', onsel);
    return () => document.removeEventListener('selectionchange', onsel);
  });

  /** Übernimmt den Text des Felds in den Volltext; Lage der Schreibmarke bleibt */
  async function take(newText) {
    const start = area.selectionStart;
    const end = area.selectionEnd;
    const result = nachEingabe(view, shown, newText.split('\n'));
    value = result.lines.join('\n');
    folded = [...result.folded];
    onchange?.(value);
    await tick();
    if (area.value !== text) area.value = text;
    area.setSelectionRange(start, end);
    updateCaret();
  }

  function insert(str, from = area.selectionStart, to = area.selectionEnd) {
    area.setRangeText(str, from, to, 'end');
    take(area.value);
  }

  function onkeydown(event) {
    if (event.key === 'Escape') {
      tabFree = true;
      return;
    }
    if (event.key === 'Tab' && !tabFree) {
      event.preventDefault();
      const start = area.selectionStart;
      const lineStart = area.value.lastIndexOf('\n', start - 1) + 1;
      if (event.shiftKey) {
        const n = area.value.slice(lineStart, lineStart + 2).match(/^ {1,2}/)?.[0].length ?? 0;
        if (n) area.setRangeText('', lineStart, lineStart + n, 'preserve');
        take(area.value);
      } else insert('  ');
    } else if (event.key === 'Enter' && !event.shiftKey && !event.metaKey) {
      event.preventDefault();
      const start = area.selectionStart;
      const lineStart = area.value.lastIndexOf('\n', start - 1) + 1;
      const current = area.value.slice(lineStart, start);
      const indent = current.match(/^\s*/)?.[0] ?? '';
      insert('\n' + indent + (/[{[]\s*$/.test(current) ? '  ' : ''));
    }
    tabFree = event.key === 'Escape';
  }

  function toggleFold(real) {
    folded = foldSet.has(real) ? folded.filter((f) => f !== real) : [...folded, real];
  }

  // ---------- Schnittstelle: springen, markieren, lesen ----------
  /** Klappt gefaltete Bereiche auf, die eine der Zeilen verbergen */
  function unfoldAround(...reals) {
    const keep = folded.filter((h) => !reals.some((l) => ranges.has(h) && h < l && l < /** @type {number} */ (ranges.get(h))));
    if (keep.length !== folded.length) folded = keep;
  }

  /** Stelle im Volltext als Stelle im sichtbaren Text des Felds */
  function toShown(offset) {
    const { line, col } = lineOf(offset);
    const d = Math.max(0, view.findIndex((v) => v.real === line));
    let pos = 0;
    for (let k = 0; k < d; k++) pos += shown[k].length + 1;
    return { pos: pos + Math.min(col, shown[d]?.length ?? 0), d, col };
  }

  /** Stelle im sichtbaren Text als Stelle im Volltext */
  function toValue(pos) {
    const before = text.slice(0, pos).split('\n');
    const d = before.length - 1;
    const real = view[d]?.real ?? 0;
    return starts[real] + before[d].length;
  }

  /** Rollt den Editor so, dass Zeile d und Spalte col sichtbar sind (die Rinne steht davor) */
  function reveal(d, col) {
    if (!scrollBox) return;
    const row = scrollBox.querySelector(`[data-sicht="${d}"]`);
    if (row) {
      const b = scrollBox.getBoundingClientRect();
      const r = row.getBoundingClientRect();
      if (r.top < b.top) scrollBox.scrollTop -= b.top - r.top;
      else if (r.bottom > b.top + scrollBox.clientHeight) scrollBox.scrollTop += r.bottom - (b.top + scrollBox.clientHeight);
    }
    const ch = probe?.getBoundingClientRect().width ?? 8;
    const x = col * ch;
    const pad = 3 * ch;
    const visible = scrollBox.clientWidth - (gutter?.offsetWidth ?? 0) - 2 * pad;
    if (x < scrollBox.scrollLeft) scrollBox.scrollLeft = Math.max(0, x - pad);
    else if (x > scrollBox.scrollLeft + visible) scrollBox.scrollLeft = x - visible + pad;
  }

  /**
   * Markiert eine Stelle im Volltext (Zeichen ab 0) und gibt dem Editor den Fokus.
   * @param {number} start @param {number} [end]
   */
  export async function select(start, end = start) {
    unfoldAround(lineOf(start).line, lineOf(end).line);
    await tick();
    if (!area) return;
    const a = toShown(start);
    const b = toShown(end);
    area.focus({ preventScroll: true });
    area.setSelectionRange(Math.min(a.pos, b.pos), Math.max(a.pos, b.pos));
    updateCaret();
    reveal(b.d, b.col);
  }

  /**
   * Setzt die Schreibmarke an Zeile und Spalte (beide ab 1, wie in der Fußzeile).
   * @param {number} line @param {number} [col]
   */
  export function gotoLine(line, col = 1) {
    const l = Math.max(0, Math.min(starts.length - 1, line - 1));
    const len = lines[l]?.length ?? 0;
    return select(starts[l] + Math.max(0, Math.min(len, col - 1)));
  }

  /** Stelle der Auswahl im Volltext mit Zeile und Spalte (ab 1) und dem markierten Text */
  export function selection() {
    const start = area ? toValue(area.selectionStart) : 0;
    const end = area ? toValue(area.selectionEnd) : 0;
    const at = lineOf(end);
    return { start, end, text: value.slice(start, end), line: at.line + 1, col: at.col + 1 };
  }

  export function focus() {
    area?.focus({ preventScroll: true });
  }

  const row = 'h-[calc(1.125rem*var(--at-faktor))]';
  const caretReal = $derived(view[caret.line]?.real ?? 0);
</script>

<div data-el="atelier/code-editor" class={['flex min-h-0 min-w-0 flex-col border border-at-rand bg-at-ed-grund', className]}>
  {#if title}
    <div class="flex h-at-reiterzeile shrink-0 items-center gap-at-l6 bg-at-leiste px-at-l8 text-at-status text-at-text-2 shadow-[inset_0_-1px_0_var(--at-rand)]">
      <FileKind name={title} iconOnly /><span class="min-w-0 truncate">{title}</span>
    </div>
  {/if}
  <div bind:this={scrollBox} class={['min-h-0 flex-1 overflow-auto', SCROLLBARS]}>
    <div class="grid min-h-full min-w-max grid-cols-[auto_minmax(0,1fr)] font-at-code text-[calc(0.71875rem*var(--at-faktor))] leading-[calc(1.125rem*var(--at-faktor))]">
      <!-- Rinne: Fehlerzeichen, Nummer, Faltmarke; bleibt beim waagrechten Rollen stehen -->
      <div bind:this={gutter} class={['sticky left-0 z-2 py-at-l4 shadow-[inset_-1px_0_0_var(--at-rand)] select-none', focused ? 'bg-at-flaeche-2' : 'bg-at-ed-rinne']}>
        {#each view as entry, d (entry.real)}
          {@const msg = problemAt.get(entry.real)}
          <div class={['grid grid-cols-[calc(0.875rem*var(--at-faktor))_auto_calc(0.875rem*var(--at-faktor))] items-center gap-at-l2 pr-at-l2 pl-at-l4', row]}>
            <span class={['grid place-items-center text-at-skala', msg && LEVELS[msg.level].text]}>{#if msg}<Icon name={LEVELS[msg.level].icon} label="{LEVELS[msg.level].one}: {msg.message}" />{/if}</span>
            <span class={['min-w-[2ch] text-right font-at-zahl text-at-skala', d === caret.line ? 'font-semibold text-at-ed-nr-aktiv' : 'text-at-ed-nr']}>{entry.real + 1}</span>
            {#if ranges.has(entry.real)}
              <button
                type="button"
                tabindex="-1"
                aria-label={foldSet.has(entry.real) ? `Zeilen ${entry.real + 2} bis ${ranges.get(entry.real)} aufklappen` : `Zeilen ${entry.real + 2} bis ${ranges.get(entry.real)} falten`}
                aria-expanded={!foldSet.has(entry.real)}
                onclick={() => toggleFold(entry.real)}
                class="grid size-full cursor-pointer place-items-center border-0 bg-transparent p-0 text-at-skala text-at-ed-nr hover:bg-at-hover hover:text-at-ed-text"
              ><Icon name={foldSet.has(entry.real) ? 'caret-right' : 'caret-down'} /></button>
            {:else}
              <span></span>
            {/if}
          </div>
        {/each}
      </div>
      <!-- Code: Hervorhebung darunter, das Eingabefeld deckungsgleich darüber -->
      <div class="relative py-at-l4">
        <div aria-hidden="true" class="pointer-events-none text-at-ed-text">
          {#each view as entry, d (entry.real)}
            {@const msg = problemAt.get(entry.real)}
            <div data-sicht={d} class={['pr-at-l12 pl-at-l8 whitespace-pre', row, d === caret.line && 'bg-at-ed-zeile']}>
              <span class={msg && ['underline decoration-wavy underline-offset-[3px]', LEVELS[msg.level].wave]}>{#each tokens(lines[entry.real], lang) as t, j (j)}{#if t.cls}<span class={t.cls}>{t.text}</span>{:else}{t.text}{/if}{/each}</span>{#if entry.hidden.length}<span class="ml-at-l6 bg-at-ed-rinne px-at-l4 font-at text-at-einheit text-at-ed-nr">{entry.hidden.length} Zeilen</span>{/if}{#if msg}<span class={['ml-at-l12 font-at text-at-einheit', LEVELS[msg.level].text]}>{msg.message}</span>{/if}{lines[entry.real] === '' ? ' ' : ''}
            </div>
          {/each}
        </div>
        <!-- Suchtreffer: getönte Fläche über dem Code, Schrift durchsichtig, damit nur die Fläche zählt -->
        {#if marks.length}
          <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 py-at-l4 text-transparent">
            {#each view as entry (entry.real)}
              {@const parts = markAt.get(entry.real)}
              <div class={['pr-at-l12 pl-at-l8 whitespace-pre', row]}>{#if parts}{#each parts as p, j (j)}{lines[entry.real].slice(j ? parts[j - 1].to : 0, p.from)}<span class={p.current ? MARK_CURRENT : MARK}>{lines[entry.real].slice(p.from, p.to)}</span>{/each}{/if}</div>
            {/each}
          </div>
        {/if}
        <span bind:this={probe} aria-hidden="true" class="invisible absolute top-0 left-0 whitespace-pre">0</span>
        <textarea
          bind:this={area}
          aria-label={label}
          aria-invalid={problems.length ? 'true' : undefined}
          wrap="off"
          spellcheck="false"
          autocomplete="off"
          autocapitalize="off"
          value={text}
          oninput={(e) => take(e.currentTarget.value)}
          {onkeydown}
          onfocus={() => {
            focused = true;
            updateCaret();
          }}
          onblur={() => (focused = false)}
          onclick={updateCaret}
          class="at-eingabe-bloss absolute inset-0 m-0 block size-full resize-none overflow-hidden border-0 bg-transparent py-at-l4 pr-at-l12 pl-at-l8 font-[inherit] text-[length:inherit] leading-[inherit] whitespace-pre text-transparent caret-at-ed-text outline-none selection:bg-at-ed-auswahl selection:text-transparent focus:shadow-none focus:ring-0"
        ></textarea>
      </div>
    </div>
  </div>
  {#if footer}
    <div class="flex h-at-status shrink-0 items-center gap-at-l10 bg-at-leiste px-at-l8 text-at-status whitespace-nowrap text-at-text-2 shadow-[inset_0_1px_0_var(--at-rand)]">
      <span>Zeile <span class="font-at-zahl text-at-text">{caretReal + 1}</span>, Spalte <span class="font-at-zahl text-at-text">{caret.col}</span></span>
      <span>{LANGS[lang]}</span>
      {#each counts as { level, n } (level)}
        <span class={['flex items-center gap-at-l4', LEVELS[level].text]}><Icon name={LEVELS[level].icon} /><span class="font-at-zahl">{n}</span> {n === 1 ? LEVELS[level].one : LEVELS[level].many}</span>
      {:else}
        <span class="flex items-center gap-at-l4"><Icon name="check" />keine Fehler</span>
      {/each}
    </div>
  {/if}
</div>
