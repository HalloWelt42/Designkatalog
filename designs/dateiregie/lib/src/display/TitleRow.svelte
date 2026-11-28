<script>
  // dateiregie/title-row - Titelzeile (Vorgabe B7): Titel des Schritts 20 px 700 und ein Satz, was hier geschieht
  // (14 px Nebentext), auf gemeinsamer Grundlinie; bricht um, statt abzuschneiden.
  import { TITLE_ROW } from './classes.js';

  /** @type {{ title: string, text?: string, level?: 1 | 2, class?: string, children?: import('svelte').Snippet }} */
  let { title, text, level = 1, class: className = '', children } = $props();
</script>

<div data-el="dateiregie/title-row" class={[TITLE_ROW, className]}>
  <svelte:element this={`h${level}`} class="text-dr-titel font-bold text-dr-text">{title}</svelte:element>
  {#if text}<p class="dr-klein">{text}</p>{/if}
  {@render children?.()}
</div>
