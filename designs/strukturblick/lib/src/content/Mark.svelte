<script>
  // strukturblick/mark - Markierte Stelle im Text (.af-mark): Treffer einer Suche in Warnton und 600.
  // Mit text und query markiert das Bauteil jede Fundstelle selbst (Groß und klein egal), sonst den ganzen Inhalt.
  import { MARK } from './classes.js';

  /** @type {{ text?: string, query?: string, class?: string, children?: import('svelte').Snippet }} */
  let { text, query = '', class: className = '', children } = $props();

  /** Text in Teile ohne und mit Treffer zerlegen */
  const parts = $derived.by(() => {
    if (text === undefined) return null;
    const q = query.trim().toLowerCase();
    if (!q) return [{ t: text, hit: false }];
    const out = [];
    const lower = text.toLowerCase();
    let at = 0;
    for (let i = lower.indexOf(q); i !== -1; i = lower.indexOf(q, at)) {
      if (i > at) out.push({ t: text.slice(at, i), hit: false });
      out.push({ t: text.slice(i, i + q.length), hit: true });
      at = i + q.length;
    }
    if (at < text.length) out.push({ t: text.slice(at), hit: false });
    return out;
  });
</script>

{#if parts}
  <span data-el="strukturblick/mark">{#each parts as part, i (i)}{#if part.hit}<mark class={[MARK, className]}>{part.t}</mark>{:else}{part.t}{/if}{/each}</span>
{:else}
  <mark data-el="strukturblick/mark" class={[MARK, className]}>{@render children?.()}</mark>
{/if}
