<script>
  // strukturblick/query-console - Abfragekonsole, aufgeklappt (Vorgabe D2): Kopf mit Sprachwahl (jq, SQL, JSONPath, Suche),
  // Quelle, Abfragen-Verlauf und Einklappen; Rumpf zweispaltig mit Ausdruck und Ergebnis (im schmalen Feld untereinander);
  // Fuß mit den Aktionen zum Ergebnis (Snippet actions). Ausdruck mit Zeilennummern und Syntaxfarben der Sprache, die
  // aktive Zeile leicht hinterlegt mit Schreibmarke. Ergebnis als nummerierte Stücke in JSON-Farben, darunter das Ende.
  // Zustände: gültig (Haken), aktuell (Blitz und Laufzeit), Fehler (Zeilennummer rot, Kästchen mit Wellenlinie genau am
  // Zeichen, Blase mit Spitze an der Spalte), veraltet (Ergebnis 45 % Deckkraft), Fehlerzeile mit Vorschlag "Einsetzen"
  // statt der Aktionen. Ohne Ausdruck steht ein Hinweis statt des Ergebnisses.
  // Der Kopf bricht bei Platzmangel um. hint zeigt unter dem Ausdruck die Tastenhilfe (Tab, Befehl Enter); hint false
  // nimmt sie weg, wenn die Konsole nur anzeigt.
  import Icon from '../foundations/Icon.svelte';
  import Badge from './Badge.svelte';
  import HintBadge from './HintBadge.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Code from '../content/Code.svelte';
  import Kbd from '../content/Kbd.svelte';
  import { QUERY_LANGS } from './classes.js';

  /**
   * @typedef {{ line: number, col: number, message: string, suggestion?: string }} QueryError
   * @type {{
   *   lang?: string, expression?: string, source?: string, error?: QueryError | null,
   *   results?: string[], timing?: string, summary?: string, end?: string, stale?: boolean,
   *   hint?: boolean, oncollapse?: () => void, onhistory?: () => void, oncopy?: () => void, onapply?: (suggestion: string) => void,
   *   actions?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    lang = $bindable('jq'),
    expression = '',
    source,
    error = null,
    results = [],
    timing,
    summary,
    end,
    stale = false,
    hint = true,
    oncollapse,
    onhistory,
    oncopy,
    onapply,
    actions,
    class: className = '',
  } = $props();

  const syntax = $derived(QUERY_LANGS.find((l) => l.value === lang)?.syntax ?? 'text');
  const lines = $derived(expression ? expression.split('\n') : []);
  const active = $derived(error ? error.line : lines.length);
  const isStale = $derived(stale || !!error);

  const FACH_KOPF = 'flex min-h-[calc(var(--sb-knopf-hoehe)-0.375rem)] min-w-0 shrink-0 items-center gap-2 text-sb-marke whitespace-nowrap text-sb-text-3';
  const ETIKETT = 'font-semibold tracking-[0.06em] uppercase';
</script>

<section data-el="strukturblick/query-console" aria-label="Abfrage" class={['@container flex min-h-0 min-w-0 flex-col bg-sb-panel-2', className]}>
  <div class="flex min-h-[calc(var(--sb-knopf-hoehe)+0.75rem)] min-w-0 shrink-0 flex-wrap items-center gap-x-3 gap-y-2 px-3 py-1.5 text-sb-klein text-sb-text-2 sb-linie-unten">
    <Icon name="terminal" class="text-sb-akzent" />
    <Segmented options={QUERY_LANGS} bind:value={lang} label="Sprache" wrap />
    {#if source}
      <span class="min-w-0 truncate text-sb-text-3 @max-[45rem]:hidden">auf <span class="font-sb-mono text-sb-text-2">{source}</span></span>
    {/if}
    <span class="ml-auto flex shrink-0 items-center gap-2">
      {#if onhistory}
        <Button variant="quiet" icon="clock-rotate-left" onclick={onhistory} aria-label="Abfragen-Verlauf"><span class="@max-[45rem]:hidden">Abfragen-Verlauf</span></Button>
      {/if}
      {#if oncollapse}<IconButton icon="chevron-down" variant="quiet" label="Abfrage einklappen" onclick={oncollapse} />{/if}
    </span>
  </div>

  <div class="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3 p-3 @min-[31.25rem]:grid-cols-2 @min-[31.25rem]:grid-rows-[minmax(0,1fr)]">
    <div class="flex min-h-0 min-w-0 flex-col gap-2">
      <div class={FACH_KOPF}>
        <span class={ETIKETT}>Ausdruck</span>
        <span class="ml-auto flex items-center gap-1">
          {#if error}<Badge tone="error" icon="circle-exclamation" font="sans">1 Fehler</Badge>{:else if lines.length}<HintBadge kind="valid" font="sans" />{/if}
        </span>
      </div>
      <div class="min-h-0 flex-1 cursor-text overflow-auto bg-sb-eingabe py-2 font-sb-mono text-sb-gross leading-[1.6] sb-mulde" role="textbox" aria-readonly="true" aria-multiline="true" aria-label="Ausdruck" tabindex="0">
        {#each lines as line, i (i)}
          {@const n = i + 1}
          {@const isError = error?.line === n}
          <div class={['grid grid-cols-[4ch_minmax(0,1fr)] gap-2 pr-3', n === active && 'bg-sb-wechsel']}>
            <span class={['text-right text-sb-klein leading-[calc(var(--sb-gross)*1.6)] select-none', isError ? 'font-semibold text-sb-fehler' : n === active ? 'text-sb-text-1' : 'text-sb-text-3']}>{n}</span>
            <code class="min-w-0 [font:inherit] [overflow-wrap:anywhere] whitespace-pre-wrap">
              {#if isError}
                {@const at = error.col - 1}
                <Code bare wrap lang={syntax} text={line.slice(0, at)} /><span
                  class="relative bg-sb-fehler-weich underline decoration-sb-fehler decoration-wavy decoration-2 underline-offset-4"
                  >{line.slice(at, at + 1) || ' '}<span class="absolute top-[0.15em] left-0 inline-block h-[1.15em] w-0.5 bg-sb-akzent" aria-hidden="true"></span></span
                ><Code bare wrap lang={syntax} text={line.slice(at + 1)} />
                <span class="block pt-1.5 pb-1 whitespace-normal" style:padding-left={`${at}ch`}>
                  <span
                    role="alert"
                    class="relative inline-flex items-center gap-2 bg-sb-fehler-weich px-2 py-1 font-sb text-sb-klein leading-[1.35] font-medium text-sb-fehler shadow-sb-ruhig before:absolute before:-top-1.5 before:left-0 before:h-1.5 before:w-3 before:bg-sb-fehler-weich before:content-[''] before:[clip-path:polygon(0_100%,50%_0,100%_100%)]"
                  >
                    <Icon name="circle-exclamation" />{error.message}
                  </span>
                </span>
              {:else}
                <Code bare wrap lang={syntax} text={line} />{#if n === active}<span class="ml-px inline-block h-[1.15em] w-0.5 bg-sb-akzent align-text-bottom" aria-hidden="true"></span>{/if}
              {/if}
            </code>
          </div>
        {:else}
          <p class="m-0 px-3 font-sb text-sb-klein text-sb-text-3">Noch kein Ausdruck. Tippe etwa <Code text=".bestellungen[]" />.</p>
        {/each}
      </div>
      {#if hint}
        <div class="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 text-sb-marke text-sb-text-3">
          Ergebnis beim Tippen. <Kbd>Tab</Kbd> ergänzt Namen, <Kbd keys={['⌘', 'Enter']} label="Befehl Enter" /> legt ein neues Dokument an.
        </div>
      {/if}
    </div>

    <div class="flex min-h-0 min-w-0 flex-col gap-2">
      <div class={FACH_KOPF}>
        <span class={ETIKETT}>Ergebnis</span>
        {#if results.length}
          {#if isStale}<HintBadge kind="stale" font="sans" />{:else if timing}<Badge tone="good" icon="bolt" font="sans">aktuell, {timing}</Badge>{/if}
          {#if summary}<span class="min-w-0 truncate text-sb-klein text-sb-text-3">{summary}</span>{/if}
          {#if oncopy}<IconButton icon="copy" variant="quiet" size="sm" label="Ergebnis kopieren" onclick={oncopy} class="ml-auto" />{/if}
        {/if}
      </div>
      <div class={['min-h-0 flex-1 overflow-auto bg-sb-eingabe font-sb-mono text-sb-klein leading-[1.55] sb-mulde', isStale && '[&>*]:opacity-45']}>
        {#each results as piece, i (i)}
          <div class={['grid grid-cols-[3ch_minmax(0,1fr)] gap-2 px-3 py-1', i > 0 && 'sb-linie-oben']}>
            <span class="text-right text-sb-marke text-sb-text-3 select-none">{i + 1}</span>
            <pre class="m-0 min-w-0 [font:inherit] [overflow-wrap:anywhere] whitespace-pre-wrap">{#each piece.split('\n') as l, j (j)}<Code bare lang="json" text={l} />{'\n'}{/each}</pre>
          </div>
        {:else}
          <p class="m-0 px-3 py-2 font-sb text-sb-klein text-sb-text-3">Ohne Ausdruck gibt es kein Ergebnis.</p>
        {/each}
        {#if end && results.length}<div class="px-3 py-2 font-sb text-sb-marke text-sb-text-3 sb-linie-oben">{end}</div>{/if}
      </div>
    </div>
  </div>

  <div class="flex shrink-0 flex-wrap items-center gap-2 px-3 py-2 text-sb-klein text-sb-text-3 sb-linie-oben">
    {#if error}
      <div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2 bg-sb-fehler-weich py-1 pr-1 pl-3 text-sb-klein font-medium text-sb-fehler" role="status">
        <Icon name="circle-exclamation" />
        <span>Ausdruck unvollständig. Rechts steht das letzte gültige Ergebnis.</span>
        {#if error.suggestion}
          <span class="ml-auto flex items-center gap-2 font-normal text-sb-text-1">
            Gemeint: <Code bare lang={syntax} text={error.suggestion} class="font-sb-mono" />
            <Button icon="check" onclick={() => onapply?.(error.suggestion)}>Einsetzen</Button>
          </span>
        {/if}
      </div>
    {:else}
      {@render actions?.()}
    {/if}
  </div>
</section>
