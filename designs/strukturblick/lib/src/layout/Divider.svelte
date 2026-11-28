<script>
  // strukturblick/divider - Haarlinie (Vorgabe 1.5): 1 px in --sb-rand-1, stark in --sb-rand-2. Waagrecht oder senkrecht.
  // Mit label steht ein Etikett vor der Linie (Abschnitt in Listen und Menüs).
  import { LABEL } from '../foundations/classes.js';

  /** @type {{ orientation?: 'horizontal' | 'vertical', strong?: boolean, label?: string, class?: string }} */
  let { orientation = 'horizontal', strong = false, label, class: className = '' } = $props();

  const tone = $derived(strong ? 'bg-sb-rand-2' : 'bg-sb-rand-1');
</script>

{#if orientation === 'vertical'}
  <span data-el="strukturblick/divider" role="separator" aria-orientation="vertical" class={['block w-px shrink-0 self-stretch', tone, className]}></span>
{:else if label}
  <div data-el="strukturblick/divider" role="separator" class={['flex items-center gap-2', className]}>
    <span class={[LABEL, 'whitespace-nowrap']}>{label}</span>
    <span class={['h-px min-w-0 flex-1', tone]}></span>
  </div>
{:else}
  <hr data-el="strukturblick/divider" class={['h-px border-0', tone, className]} />
{/if}
