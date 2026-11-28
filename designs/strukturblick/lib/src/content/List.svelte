<script>
  // strukturblick/list - Listen (.ez-merkliste, .ez-erklaerung, .wz-befund-liste): notes ist die Merkliste mit Punkten,
  // steps die nummerierte Erklärung in Grundschrift, status eine Liste mit Symbol je Punkt (gut, Warnung, Fehler).
  // items als Text oder mit Snippet item für reichere Einträge (Inline-Code, Hervorhebung).
  import Icon from '../foundations/Icon.svelte';

  /**
   * @typedef {{ text?: string, icon?: string, tone?: 'good' | 'warn' | 'error' | 'muted' }} Item
   * @type {{ items: (string | Item)[], variant?: 'notes' | 'steps' | 'status', class?: string,
   *   item?: import('svelte').Snippet<[any, number]> }}
   */
  let { items, variant = 'notes', class: className = '', item } = $props();

  const tones = { good: 'text-sb-gut', warn: 'text-sb-warn', error: 'text-sb-fehler', muted: 'text-sb-text-3' };
  const icons = { good: 'circle-check', warn: 'triangle-exclamation', error: 'circle-xmark', muted: 'circle-minus' };
  const norm = (it) => (typeof it === 'string' ? { text: it } : it);
</script>

{#if variant === 'steps'}
  <ol data-el="strukturblick/list" class={['m-0 list-decimal space-y-2 pl-[1.4em] text-sb-gross leading-[1.5] marker:text-sb-text-3', className]}>
    {#each items as raw, i (i)}<li>{#if item}{@render item(raw, i)}{:else}{norm(raw).text}{/if}</li>{/each}
  </ol>
{:else if variant === 'status'}
  <ul data-el="strukturblick/list" class={['m-0 flex list-none flex-col gap-1 p-0 text-sb-klein', className]}>
    {#each items as raw, i (i)}
      {@const it = norm(raw)}
      <li class="flex items-baseline gap-2">
        <Icon name={it.icon ?? icons[it.tone ?? 'muted']} class={['w-[1.2em] shrink-0 text-center', tones[it.tone ?? 'muted']]} />
        <span class="min-w-0">{#if item}{@render item(raw, i)}{:else}{it.text}{/if}</span>
      </li>
    {/each}
  </ul>
{:else}
  <ul data-el="strukturblick/list" class={['m-0 list-disc space-y-2 pl-[1.2em] marker:text-sb-text-3', className]}>
    {#each items as raw, i (i)}<li>{#if item}{@render item(raw, i)}{:else}{norm(raw).text}{/if}</li>{/each}
  </ul>
{/if}
