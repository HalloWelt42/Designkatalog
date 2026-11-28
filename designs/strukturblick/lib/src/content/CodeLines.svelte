<script>
  // strukturblick/code-lines - Code mit Zeilennummern (Vorgabe E2, .wz-code): Nummer 6ch rechtsbündig, optional das
  // Zeichen + oder - (2ch), dann der Text in Syntaxfarben. Zustände je Zeile: add (hinzu), remove (weg), marked
  // (Fundstelle, gewählt), quiet (grau). Eine Stelle im Text (range) wird gewellt unterstrichen (error, warn) oder als neu
  // hervorgehoben (new); note setzt eine getönte Anmerkung unter die Zeile. Einträge mit skip sind ausgelassene Bereiche.
  // wrap bricht lange Zeilen um, sonst rollt der Block waagrecht.
  import Code from './Code.svelte';

  /**
   * @typedef {{ n?: number, text?: string, sign?: '+' | '-', kind?: 'add' | 'remove' | 'marked' | 'quiet',
   *   range?: { from: number, to: number, tone: 'error' | 'warn' | 'new' }, note?: { text: string, tone?: 'error' | 'warn' },
   *   skip?: string }} Line
   * @type {{ lines: Line[], lang?: string, wrap?: boolean, signs?: boolean, label?: string, class?: string }}
   */
  let { lines, lang, wrap = false, signs, label, class: className = '' } = $props();

  const withSigns = $derived(signs ?? lines.some((l) => l.sign));
  const rows = {
    add: 'bg-sb-diff-hinzu',
    remove: 'bg-sb-diff-weg',
    marked: 'bg-sb-gewaehlt',
    quiet: '',
  };
  const ranges = {
    error: 'underline decoration-wavy decoration-sb-fehler decoration-2 underline-offset-4',
    warn: 'underline decoration-wavy decoration-sb-warn decoration-2 underline-offset-4',
    new: 'bg-sb-gut-weich font-bold text-sb-gut shadow-[inset_0_-2px_0_var(--sb-gut)]',
  };
  const notes = { error: 'bg-sb-fehler-weich text-sb-fehler', warn: 'bg-sb-warn-weich text-sb-warn' };
</script>

<div
  data-el="strukturblick/code-lines"
  role="group"
  aria-label={label}
  class={['py-2 pb-4 font-sb-mono text-sb-klein leading-[1.65]', wrap ? 'w-auto' : 'w-max min-w-full', className]}
>
  {#each lines as line, i (i)}
    {#if line.skip}
      <div class="py-0.5 pl-[calc(6ch+0.75rem)] font-sb text-sb-klein text-sb-text-3">{line.skip}</div>
    {:else}
      <div class={['flex pr-4', wrap ? 'whitespace-pre-wrap [overflow-wrap:anywhere]' : 'whitespace-pre', line.kind && rows[line.kind]]}>
        <span class="w-[6ch] shrink-0 pr-3 text-right text-sb-text-3 select-none">{line.n ?? ''}</span>
        {#if withSigns}
          <span class={['w-[2ch] shrink-0 select-none', line.sign ? 'font-bold text-sb-text-1' : 'text-sb-text-3']}>{line.sign ?? ''}</span>
        {/if}
        <span class={['min-w-0 flex-auto', line.kind === 'quiet' && 'text-sb-text-3 [&_*]:text-sb-text-3']}>
          {#if line.range}
            {@const t = line.text ?? ''}
            <Code bare text={t.slice(0, line.range.from)} {lang} /><span class={ranges[line.range.tone]}
              ><Code bare text={t.slice(line.range.from, line.range.to)} {lang} /></span
            ><Code bare text={t.slice(line.range.to)} {lang} />
          {:else}
            <Code bare text={line.text ?? ''} {lang} />
          {/if}
        </span>
      </div>
      {#if line.note}
        <div class={['mt-0.5 mr-3 mb-1 ml-[calc(8ch+0.75rem)] flex max-w-[64ch] items-baseline gap-2 px-3 py-1 font-sb text-sb-klein whitespace-normal', notes[line.note.tone ?? 'error']]}>
          {line.note.text}
        </div>
      {/if}
    {/if}
  {/each}
</div>
