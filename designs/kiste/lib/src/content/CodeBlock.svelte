<script>
  // kiste/code-block - Codeblock (Abschnitt 4 .s-code): Mono 14 px, Zeilenhöhe 1,6, Papier tief, Ecke 4, Innenrand 16.
  // wrap (Vorgabe) bricht lange Zeilen um (pre-wrap, anywhere); wrap false lässt nur das Feld seitlich rollen (pre
  // mit Rollen). title steht als Mono-Beschriftung darüber, copy setzt "Kopieren" als Symbolknopf dazu (Rückmeldung
  // "kopiert" für 1,6 s). numbers zeigt Zeilennummern leise.
  import IconButton from '../actions/IconButton.svelte';
  import { CODE_BLOCK } from './classes.js';

  /** @type {{ code: string, title?: string, wrap?: boolean, copy?: boolean, numbers?: boolean, class?: string }} */
  let { code, title, wrap = true, copy = false, numbers = false, class: className = '' } = $props();

  let copied = $state(false);
  const lines = $derived(code.replace(/\n$/, '').split('\n'));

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

<figure data-el="kiste/code-block" class={['m-0 grid min-w-0 gap-2', className]}>
  {#if title || copy}
    <figcaption class="flex min-w-0 items-center justify-between gap-2">
      {#if title}<span class="ki-etikett truncate">{title}</span>{:else}<span></span>{/if}
      {#if copy}
        <span class="inline-flex items-center gap-2">
          {#if copied}<span class="text-ki-klein text-ki-gut" role="status">kopiert</span>{/if}
          <IconButton label="Code kopieren" icon={copied ? 'check' : 'copy'} size="sm" variant="bare" onclick={doCopy} />
        </span>
      {/if}
    </figcaption>
  {/if}
  <pre class={[CODE_BLOCK, wrap ? 'whitespace-pre-wrap ki-umbruch' : 'overflow-x-auto whitespace-pre']}><code>{#if numbers}{#each lines as line, i (i)}<span class="grid grid-cols-[2.5ch_minmax(0,1fr)] gap-3"><span class="text-end text-ki-tinte-leise select-none" aria-hidden="true">{i + 1}</span><span>{line || ' '}</span></span>{/each}{:else}{code}{/if}</code></pre>
</figure>
