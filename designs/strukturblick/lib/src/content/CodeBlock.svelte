<script>
  // strukturblick/code-block - Codeblock (.ez-code, .an-code-block): eingelassene Fläche in Mono, rollt waagrecht und
  // bricht nie um. lang färbt die Zeilen (json, yaml, jq, sql, code). result ist die Ergebnisform in der Mulde (Beispiele
  // im Lexikon), size gross die Lesegröße im Artikel.
  import Code from './Code.svelte';
  import { CODE_BLOCK } from './classes.js';

  /** @type {{ code: string, lang?: string, result?: boolean, size?: 'klein' | 'gross', label?: string, class?: string }} */
  let { code, lang, result = false, size = 'klein', label, class: className = '' } = $props();

  const lines = $derived(code.replace(/\n$/, '').split('\n'));
</script>

<pre
  data-el="strukturblick/code-block"
  aria-label={label}
  class={[CODE_BLOCK, result ? 'bg-sb-mulde' : 'bg-sb-eingabe', size === 'gross' ? 'text-sb-gross' : 'text-sb-klein', className]}>{#each lines as line, i (i)}<Code bare text={line} {lang} />{#if i < lines.length - 1}{'\n'}{/if}{/each}</pre>
