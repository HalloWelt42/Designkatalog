<script>
  // strukturblick/code - Code im Text (.ez-erklaerung code, .ez-artikel code): Mono in einer Mulde, bricht nie um.
  // Mit lang erhält der Ausdruck die Syntaxfarben (jq, sql, json, yaml, jsonpath, code). bare lässt die Mulde weg,
  // so färben Codeblock, Codezeilen, Editor und Konsole ihre Zeilen mit demselben Bauteil. bare mit wrap behält
  // Leerzeichen, bricht aber am Zeilenende um (Ausdruck der Konsole im schmalen Feld).
  import { tokenize, SYNTAX } from './syntax.js';
  import { CODE_INLINE } from './classes.js';

  /** @type {{ text?: string, lang?: string, bare?: boolean, wrap?: boolean, class?: string, children?: import('svelte').Snippet }} */
  let { text, lang, bare = false, wrap = false, class: className = '', children } = $props();

  const tokens = $derived(text !== undefined && lang ? tokenize(lang, text) : null);
</script>

<code data-el="strukturblick/code" class={[bare ? (wrap ? '[font:inherit] whitespace-pre-wrap' : '[font:inherit] whitespace-pre') : CODE_INLINE, className]}
  >{#if tokens}{#each tokens as token, i (i)}<span class={SYNTAX[token.k]}>{token.t}</span>{/each}{:else if text !== undefined}{text}{:else}{@render children?.()}{/if}</code
>
