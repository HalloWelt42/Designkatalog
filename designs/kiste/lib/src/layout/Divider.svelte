<script>
  // kiste/divider - Trenner (.h-trenner, .r-trenner): 1 px Linie in --ki-papier-linie. Waagrecht oder senkrecht;
  // dashed gestrichelt (Zeile leer, Ablage). Mit label steht eine Mono-Beschriftung in Großbuchstaben vor der Linie.
  import { EYEBROW } from '../foundations/classes.js';

  /** @type {{ orientation?: 'horizontal' | 'vertical', dashed?: boolean, label?: string, class?: string }} */
  let { orientation = 'horizontal', dashed = false, label, class: className = '' } = $props();
</script>

{#if orientation === 'vertical'}
  <span data-el="kiste/divider" role="separator" aria-orientation="vertical" class={['block w-0 shrink-0 self-stretch border-l border-ki-papier-linie', dashed && 'border-dashed', className]}></span>
{:else if label}
  <div data-el="kiste/divider" role="separator" class={['flex items-center gap-3', className]}>
    <span class={[EYEBROW, 'whitespace-nowrap']}>{label}</span>
    <span class={['h-0 min-w-0 flex-1 border-t border-ki-papier-linie', dashed && 'border-dashed']}></span>
  </div>
{:else}
  <hr data-el="kiste/divider" class={['m-0 h-0 border-0 border-t border-ki-papier-linie', dashed && 'border-dashed', className]} />
{/if}
