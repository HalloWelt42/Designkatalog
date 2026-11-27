<script>
  // mirage/code-block - Codeblock (Vorgabe H3): Fläche #292d3e, Grundtext #a6accd, Zeichenfarben des Schemas,
  // Rahmen 6 px Rundung, 16 px Innenabstand, waagrecht scrollbar mit dünner Leiste, die erst beim Überfahren erscheint.
  // Kopiertaste ab sm oben rechts (Weiß 20 %, Hover 60 %, nach dem Kopieren indigo-400 mit Meldung).
  // Optional Zeilennummern und Fokuszeilen (übrige Zeilen unscharf und 65 %, beim Überfahren scharf, 350 ms).
  import { scale } from 'svelte/transition';
  import Icon from '../icons/Icon.svelte';
  import { highlight, TOKEN_CLASS } from './highlight.js';

  /**
   * @type {{
   *   code: string,
   *   lang?: 'js' | 'css' | 'bash' | 'json' | 'html' | 'text',
   *   lineNumbers?: boolean,
   *   focus?: number[],
   *   copy?: boolean,
   *   framed?: boolean,
   *   label?: string,
   *   class?: string
   * }}
   */
  let { code, lang = 'text', lineNumbers = false, focus = [], copy = true, framed = true, label = '', class: className = '' } = $props();

  const lines = $derived(highlight(code.replace(/\n$/, ''), lang));
  const focused = $derived(new Set(focus));
  const hasFocus = $derived(focus.length > 0);

  /** @type {'idle' | 'copied' | 'failed'} */
  let status = $state('idle');
  let timer;
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  async function copyCode() {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code);
      status = 'copied';
    } catch {
      status = 'failed';
    }
    timer = setTimeout(() => (status = 'idle'), 2000);
  }
</script>

<div
  data-el="mirage/code-block"
  class={['not-prose group/code relative overflow-hidden bg-torchlight-surface', framed ? 'my-4 rounded-md' : '', className]}
>
  {#if copy}
    <div class="absolute top-0 right-0 z-10 flex items-center">
      <div class="py-1 text-sm font-bold" aria-live="polite">
        {#if status !== 'idle'}
          <span
            class={status === 'copied' ? 'text-indigo-400' : 'text-red-400'}
            in:scale={{ start: 0.95, duration: reduced ? 0 : 150 }}
            out:scale={{ start: 0.95, duration: reduced ? 0 : 75 }}
          >
            {status === 'copied' ? 'Kopiert' : 'Nicht kopiert'}
          </span>
        {/if}
      </div>
      <button
        type="button"
        onclick={copyCode}
        aria-label="Code kopieren"
        class={[
          'hidden rounded-md p-2 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 sm:block',
          status === 'copied' ? 'text-indigo-400 hover:text-indigo-400' : 'text-white/20 hover:text-white/60',
        ]}
      >
        <Icon name="clipboard" variant="regular" class="block w-6 text-center text-xl" />
      </button>
    </div>
  {/if}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollbarer Bereich muss per Tastatur erreichbar sein) -->
  <pre class="code-scroll m-0 max-w-full overflow-x-auto bg-transparent p-0" aria-label={label || undefined} tabindex="0"><code class="block min-w-max py-4 font-mono text-sm leading-6 text-torchlight-text">{#each lines as line, i (i)}<div class={['line px-4', hasFocus && !focused.has(i + 1) ? 'blur-[0.095rem] opacity-65 transition-[filter,opacity] duration-350 group-hover/code:blur-none group-hover/code:opacity-100 motion-reduce:transition-none' : '']}>{#if lineNumbers}<span class="line-number mr-4 inline-block w-[2ch] text-right text-code-comment select-none">{i + 1}</span>{/if}{#each line as token, j (j)}<span class={TOKEN_CLASS[token.type]}>{token.text}</span>{/each}{#if line.length === 0}{' '}{/if}</div>{/each}</code></pre>
</div>

<style>
  .code-scroll {
    scrollbar-width: thin;
    scrollbar-color: transparent transparent;
  }
  .code-scroll:hover {
    scrollbar-color: #ffffff4d transparent;
  }
  .code-scroll::-webkit-scrollbar {
    height: 6px;
  }
  .code-scroll::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
  }
  .code-scroll:hover::-webkit-scrollbar-thumb {
    background: #fff3;
  }
  .code-scroll:focus-visible {
    outline: 2px solid rgb(129 140 248 / 0.6);
    outline-offset: -2px;
  }
</style>
