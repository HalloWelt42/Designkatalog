<script>
  // kiste/empty-state - Leerzustand (B13, C18): ein Bild (Symbol riesig in --ki-tinte-blass, Vorgabe fa-box-open), ein
  // Titel in der Titelschrift titel-2, ein Satz in --ki-tinte-leise (höchstens 30 Zeichen breit schmal, 44 ab 36rem
  // Feldbreite), genau eine Handlung (Snippet action). Innenrand nach der eigenen Breite: 32/16 (Handy), 48/24
  // (Rechner). Mittig, ohne Fläche.
  import Icon from '../foundations/Icon.svelte';
  import { EMPTY_STATE } from './classes.js';

  /** @type {{ icon?: string, title: string, text?: string, level?: 2 | 3, class?: string, action?: import('svelte').Snippet }} */
  let { icon = 'box-open', title, text, level = 2, class: className = '', action } = $props();
</script>

<div data-el="kiste/empty-state" class={['@container min-w-0', className]}>
  <div class={EMPTY_STATE}>
    <Icon name={icon} class="text-ki-icon-riesig text-ki-tinte-blass" />
    <svelte:element this={`h${level}`} class="ki-titelschrift text-ki-titel-2 font-normal">{title}</svelte:element>
    {#if text}<p class="max-w-[30ch] text-ki-tinte-leise @min-[36rem]:max-w-[44ch]">{text}</p>{/if}
    {#if action}<div class="mt-1 flex flex-wrap justify-center gap-2">{@render action()}</div>{/if}
  </div>
</div>
