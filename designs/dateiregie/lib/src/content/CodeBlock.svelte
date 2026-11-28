<script>
  // dateiregie/code-block - Codeblock (Vorgabe 4, ergänzt: pre.code): Feldgrund, Feldrand, Ecke 4 px, Innenrand 12 px,
  // Zeilenhöhe 1,5. Lange Zeilen rollen waagrecht statt umzubrechen; maxHeight begrenzt die Höhe (rollt dann senkrecht).
  // Mit label erscheint ein Kopf mit Dateiname oder Sprache; copy zeigt dort einen stillen Kopierknopf, der kurz
  // "Kopiert" meldet (sichtbar und für Vorleser).
  import IconButton from '../actions/IconButton.svelte';
  import { CODE_BLOCK_FRAME, CODE_BLOCK_PRE } from './classes.js';

  /** @type {{ code: string, label?: string, copy?: boolean, maxHeight?: 'none' | 'sm' | 'md', class?: string }} */
  let { code, label, copy = false, maxHeight = 'none', class: className = '' } = $props();

  const heights = { none: '', sm: 'max-h-36', md: 'max-h-72' };
  let copied = $state(false);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
      clearTimeout(timer);
      timer = setTimeout(() => (copied = false), 1600);
    } catch {
      copied = false;
    }
  }
</script>

<div data-el="dateiregie/code-block" class={[CODE_BLOCK_FRAME, className]}>
  {#if label || copy}
    <div class="flex h-dr-h2 items-center justify-between gap-2 border-b border-dr-rand-feld pr-1 pl-3">
      <span class="dr-etikett min-w-0 truncate">{label ?? ''}</span>
      {#if copy}
        <span class="flex items-center gap-2">
          <span class="text-dr-marke text-dr-gut" role="status">{copied ? 'Kopiert' : ''}</span>
          <IconButton label="Code kopieren" icon={copied ? 'check' : 'copy'} iconVariant={copied ? 'solid' : 'regular'} variant="quiet" size="sm" onclick={copyCode} />
        </span>
      {/if}
    </div>
  {/if}
  <pre tabindex="-1" class={[CODE_BLOCK_PRE, heights[maxHeight]]}><code>{code}</code></pre>
</div>
