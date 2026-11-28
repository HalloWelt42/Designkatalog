<script>
  // atelier/code-block - Codeblock (Vorgabe 4 code-block): auf --at-feld mit 1 px Rand, Systemschrift für Code 11,5 px,
  // Zeilenhöhe 1,55; links wahlweise die Zeilennummern in einer Rinne wie das Lineal (--at-lineal-grund, Chakra Petch
  // leise), oben ein Kopf mit Dateiname und Kopieren. Lange Zeilen brechen nicht um, der Block rollt waagrecht mit den
  // schmalen Rollleisten der Werkbank. Farben aus den Editor-Marken --at-ed-* (Grund, Rinne, Nummern, Syntax), Hervorhebung
  // für json, js, css, sh; highlight hinterlegt Zeilen wie die aktuelle Zeile. Zum Bearbeiten dient atelier/code-editor.
  import IconButton from '../actions/IconButton.svelte';
  import FileKind from '../display/FileKind.svelte';
  import { SCROLLBARS } from '../data/classes.js';
  import { tokens } from './syntax.js';

  /**
   * @type {{ code: string, lang?: 'json' | 'js' | 'css' | 'sh' | 'text', title?: string, lineNumbers?: boolean,
   *   copy?: boolean, highlight?: number[], class?: string }}
   */
  let { code, lang = 'text', title, lineNumbers = true, copy = true, highlight = [], class: className = '' } = $props();

  let copied = $state(false);

  const lines = $derived(code.replace(/\n$/, '').split('\n').map((l) => tokens(l, lang)));

  async function doCopy() {
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      copied = false;
    }
  }
</script>

<figure data-el="atelier/code-block" class={['m-0 flex min-w-0 flex-col border border-at-rand bg-at-ed-grund', className]}>
  {#if title || copy}
    <figcaption class="flex h-at-reiterzeile items-center gap-at-l6 bg-at-leiste pr-at-l2 pl-at-l8 text-at-status text-at-text-2 shadow-[inset_0_-1px_0_var(--at-rand)]">
      {#if title}<FileKind name={title} iconOnly /><span class="min-w-0 truncate">{title}</span>{/if}
      {#if copy}
        <span class="ml-auto flex items-center gap-at-l4">
          {#if copied}<span role="status" class="text-at-einheit text-at-text-3">Kopiert</span>{/if}
          <IconButton label="Code kopieren" icon={copied ? 'check' : 'copy'} size="tab" onclick={doCopy} />
        </span>
      {/if}
    </figcaption>
  {/if}
  <!-- Rollbereich mit der Tastatur erreichbar, damit lange Zeilen ohne Maus lesbar sind -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class={['overflow-x-auto', SCROLLBARS]} tabindex="0" role="region" aria-label={title ? `Code ${title}` : 'Code'}>
    <pre class="m-0 grid min-w-max grid-cols-[auto_minmax(0,1fr)] font-at-code text-[calc(0.71875rem*var(--at-faktor))] leading-[1.55] text-at-ed-text"><code class="contents">{#each lines as line, i (i)}<span aria-hidden="true" class={['bg-at-ed-rinne pr-at-l6 pl-at-l8 text-right font-at-zahl text-at-skala leading-[inherit] text-at-ed-nr shadow-[inset_-1px_0_0_var(--at-rand)] select-none', !lineNumbers && 'hidden']}>{i + 1}</span><span class={['pr-at-l12 pl-at-l8 whitespace-pre', highlight.includes(i + 1) && 'bg-at-ed-zeile']}>{#each line as t, j (j)}{#if t.cls}<span class={t.cls}>{t.text}</span>{:else}{t.text}{/if}{/each}</span>{/each}</code></pre>
  </div>
</figure>
