<script>
  // mirage/collapse - Aufklappbereich (Muster des Infokastens I4 und der Doku-Navigation): Kopf-Taste über die ganze Breite,
  // Pfeil 16 px gray-400 dreht offen 180 Grad (200 ms), Inhalt mit animierter Höhe (250 ms). Ohne eigene Fläche.
  import { slide } from 'svelte/transition';
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   open?: boolean,
   *   title?: string,
   *   trigger?: import('svelte').Snippet,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { open = $bindable(false), title = '', trigger, class: className = '', children } = $props();

  const uid = $props.id();
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
</script>

<div data-el="mirage/collapse" class={className}>
  <button
    type="button"
    aria-expanded={open}
    aria-controls="{uid}-panel"
    onclick={() => (open = !open)}
    class="flex w-full items-center justify-between gap-2 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
  >
    {#if trigger}{@render trigger()}{:else}<span class="font-medium">{title}</span>{/if}
    <Icon name="chevron-down" class={['text-[0.875rem] text-gray-400 transition-transform duration-200', open ? 'rotate-180' : '']} />
  </button>
  {#if open}
    <div id="{uid}-panel" transition:slide={{ duration: reduce ? 0 : 250 }}>
      {@render children()}
    </div>
  {/if}
</div>
