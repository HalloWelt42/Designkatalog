<script>
  import { rolleInBereich } from '../helpers/scroll.js';
  // strukturblick/editor - Editor (Vorgabe C2): Zeilen in Mono mit Rinne (klebt beim waagrechten Rollen links): Marke für
  // Warnung oder Fehler, Zeilennummer, Faltpfeil. Syntaxfarben für YAML und JSON (Schlüssel 600, Zeichen grau, Werte in
  // Typfarbe, Anker und Verweise in Listenfarbe, Kommentare kursiv). Faltung nach Einrückung: zugeklappte Zeilen tragen
  // die eingelassene Marke "4 Zeilen", die Nummern springen. Diagnose färbt die Rinne und unterstreicht die Stelle gewellt.
  // Cursorzeile Creme (Dunkel weicher Akzent), Nummer fett, Schreibmarke 2 px im Akzent.
  // Tastatur: Pfeil auf und ab bewegen die Schreibmarke, Pos1 und Ende an Zeilenanfang und -ende. Klick setzt sie.
  // Darunter die Diagnose (diagnostics); ein Klick auf einen Befund springt zur Stelle und klappt sie auf.
  import { SvelteSet } from 'svelte/reactivity';
  import { untrack } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import EditorDiagnostics from './EditorDiagnostics.svelte';
  import { tokenize, SYNTAX } from '../content/syntax.js';
  import { WELL_TAG } from './classes.js';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @type {{ text: string, lang?: 'yaml' | 'json', label?: string, diagnostics?: any[], cursor?: { line: number, col: number },
   *   folded?: number[], onfix?: (d: any) => void, showDiagnostics?: boolean, class?: string, bodyClass?: string }}
   */
  let {
    text,
    lang = 'yaml',
    label = 'Editor',
    diagnostics = [],
    cursor = $bindable({ line: 1, col: 1 }),
    folded = [],
    onfix,
    showDiagnostics = true,
    class: className = '',
    bodyClass = '',
  } = $props();

  const uid = $props.id();
  const lines = $derived(text.replace(/\n$/, '').split('\n'));
  const indent = (s) => (s.trim() ? s.match(/^\s*/)[0].length : -1);

  /** Faltbereiche: Zeile (1-basiert) -> letzte Zeile des Bereichs */
  const ranges = $derived.by(() => {
    const out = new Map();
    lines.forEach((line, i) => {
      const own = indent(line);
      if (own < 0) return;
      let end = i;
      for (let j = i + 1; j < lines.length; j++) {
        const ind = indent(lines[j]);
        if (ind === -1) continue;
        if (ind <= own) break;
        end = j;
      }
      if (end > i) out.set(i + 1, end + 1);
    });
    return out;
  });

  const closed = new SvelteSet();
  $effect.pre(() => {
    closed.clear();
    for (const n of folded) closed.add(n);
  });

  const visible = $derived.by(() => {
    const out = [];
    for (let n = 1; n <= lines.length; n++) {
      out.push(n);
      if (closed.has(n) && ranges.has(n)) n = ranges.get(n);
    }
    return out;
  });

  const marks = $derived(new Map(diagnostics.map((d) => [d.line, d])));

  /** Zeile in Teile zerlegen: Syntax, gewellte Stelle und Schreibmarke an ihren Spalten */
  function pieces(n) {
    const line = lines[n - 1];
    const tokens = tokenize(lang, line);
    const d = marks.get(n);
    const from = d ? d.col - 1 : -1;
    const to = d ? from + (d.length ?? 1) : -1;
    const caret = cursor.line === n ? Math.min(cursor.col - 1, line.length) : -1;
    const cuts = [...new Set([from, to, caret].filter((x) => x > 0 && x < line.length))].sort((a, b) => a - b);
    const out = [];
    let pos = 0;
    for (const token of tokens) {
      let start = pos;
      const end = pos + token.t.length;
      for (const cut of cuts.filter((c) => c > start && c < end)) {
        out.push({ t: line.slice(start, cut), k: token.k, at: start });
        start = cut;
      }
      out.push({ t: line.slice(start, end), k: token.k, at: start });
      pos = end;
    }
    return out.map((p) => ({ ...p, wave: d && p.at >= from && p.at < to ? d.level : null, caret: p.at === caret && caret > -1 }));
  }

  const wave = {
    error: 'underline decoration-wavy decoration-sb-fehler decoration-2 underline-offset-4',
    warn: 'underline decoration-wavy decoration-sb-warn decoration-2 underline-offset-4',
  };
  const gutter = { error: 'bg-sb-fehler-weich text-sb-fehler', warn: 'bg-sb-warn-weich text-sb-warn' };

  let body = $state();

  /** Beim Einhängen die Schreibmarke in die Mitte des Rollfelds holen, ohne die Seite zu rollen */
  $effect(() => {
    if (!body) return;
    const line = untrack(() => cursor.line);
    const row = body.querySelector(`[id="${uid}-z${line}"]`);
    if (row) body.scrollTop = Math.max(0, row.offsetTop - body.clientHeight / 2);
  });

  function place(line, col) {
    cursor = { line, col: Math.max(1, Math.min(col, lines[line - 1].length + 1)) };
    queueMicrotask(() => rolleInBereich(body?.querySelector(`[id="${uid}-z${line}"]`)));
  }

  function jump(d) {
    for (const [start, end] of ranges) if (closed.has(start) && d.line > start && d.line <= end) closed.delete(start);
    place(d.line, d.col);
  }

  function toggle(n) {
    if (closed.has(n)) closed.delete(n);
    else closed.add(n);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const at = visible.indexOf(cursor.line);
    const actions = {
      ArrowDown: () => at < visible.length - 1 && place(visible[at + 1], cursor.col),
      ArrowUp: () => at > 0 && place(visible[at - 1], cursor.col),
      Home: () => place(cursor.line, 1),
      End: () => place(cursor.line, Infinity),
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    actions[event.key]();
  }
</script>

<div data-el="strukturblick/editor" class={['flex min-h-0 min-w-0 flex-col bg-sb-panel', className]}>
  <div
    bind:this={body}
    role="textbox"
    aria-multiline="true"
    aria-readonly="true"
    aria-label={label}
    tabindex="0"
    {onkeydown}
    class={['relative min-h-0 flex-1 overflow-auto bg-sb-eingabe', FOCUS_RING_INSET, bodyClass]}
  >
    <div class="w-max min-w-full py-1 font-sb-mono text-sb-klein">
      {#each visible as n (n)}
        {@const d = marks.get(n)}
        {@const isCursor = cursor.line === n}
        {@const foldable = ranges.has(n)}
        {@const isClosed = foldable && closed.has(n)}
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <div
          id={`${uid}-z${n}`}
          class="flex min-h-[calc(var(--sb-zeile)*0.78)] scroll-mt-(--sb-zeile) leading-[calc(var(--sb-zeile)*0.78)] whitespace-pre"
          onclick={() => place(n, Infinity)}
        >
          <span
            class={[
              'sticky left-0 z-1 flex w-[calc(var(--sb-klein)*5.2)] shrink-0 items-center gap-1 px-1 shadow-[inset_-1px_0_0_var(--sb-rand-1)]',
              d ? gutter[d.level] : 'bg-sb-panel-2 text-sb-text-3',
            ]}
          >
            <span class="w-[1.1em] shrink-0 text-center text-sb-marke">
              {#if d}<Icon name={d.level === 'error' ? 'circle-xmark' : 'triangle-exclamation'} label={d.level === 'error' ? 'Fehler' : 'Warnung'} />{/if}
            </span>
            <span class={['flex-1 text-right', isCursor && 'font-semibold text-sb-text-1']}>{n}</span>
            <span class="w-[1.1em] shrink-0 text-center text-sb-marke">
              {#if foldable}
                <button
                  type="button"
                  tabindex="-1"
                  title={isClosed ? 'Aufklappen' : 'Zuklappen'}
                  aria-label={isClosed ? `Zeile ${n} aufklappen` : `Zeile ${n} zuklappen`}
                  class="cursor-pointer border-0 bg-transparent p-0 text-inherit hover:text-sb-akzent"
                  onclick={(e) => (e.stopPropagation(), toggle(n))}
                >
                  <Icon name={isClosed ? 'caret-right' : 'caret-down'} />
                </button>
              {/if}
            </span>
          </span>
          <span class={['flex-1 pr-6 pl-3', isCursor && 'bg-sb-gewaehlt']}
            >{#each pieces(n) as p, i (i)}{#if p.caret}<span class="mx-[-1px] inline-block h-[1.25em] w-0.5 bg-sb-akzent-flaeche align-middle" aria-hidden="true"></span>{/if}<span
                class={[SYNTAX[p.k], p.wave && wave[p.wave]]}>{p.t}</span
              >{/each}{#if isCursor && cursor.col > lines[n - 1].length}<span class="mx-[-1px] inline-block h-[1.25em] w-0.5 bg-sb-akzent-flaeche align-middle" aria-hidden="true"></span>{/if}{#if isClosed}<button
                type="button"
                tabindex="-1"
                title="Aufklappen"
                class={['ml-2 cursor-pointer border-0 font-sb', WELL_TAG]}
                onclick={(e) => (e.stopPropagation(), toggle(n))}>{ranges.get(n) - n} Zeilen</button
              >{/if}</span
          >
        </div>
      {/each}
    </div>
  </div>
  {#if showDiagnostics}
    <EditorDiagnostics {diagnostics} {cursor} onjump={jump} {onfix} />
  {/if}
</div>
