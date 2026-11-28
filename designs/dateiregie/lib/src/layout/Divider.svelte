<script>
  // dateiregie/divider - Trenner (Vorgabe 4, hr.trenner): 1 px Linie in --dr-rand, oben und unten 8 px.
  // Waagrecht oder senkrecht; mit label steht ein Etikett vor der Linie (Abschnitt in Listen und Menüs).
  import { LABEL } from '../foundations/classes.js';

  /** @type {{ orientation?: 'horizontal' | 'vertical', label?: string, class?: string }} */
  let { orientation = 'horizontal', label, class: className = '' } = $props();
</script>

{#if orientation === 'vertical'}
  <span data-el="dateiregie/divider" role="separator" aria-orientation="vertical" class={['block w-px shrink-0 self-stretch bg-dr-rand', className]}></span>
{:else if label}
  <div data-el="dateiregie/divider" role="separator" class={['my-2 flex items-center gap-2', className]}>
    <span class={[LABEL, 'whitespace-nowrap']}>{label}</span>
    <span class="h-px min-w-0 flex-1 bg-dr-rand"></span>
  </div>
{:else}
  <hr data-el="dateiregie/divider" class={['my-2 h-0 border-0 border-t border-dr-rand', className]} />
{/if}
