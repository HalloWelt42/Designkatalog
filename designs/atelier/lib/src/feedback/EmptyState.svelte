<script>
  // atelier/empty-state - Leerzustand (G8 .at-leer, C7 .mk-leer): Symbol 22 px und ein Satz in 11,5 px leise, was zu
  // tun ist ("Noch keine Maske. Auswahl ziehen und Maske aus Auswahl."), mittig mit Innenrand 24 px 12 px; darunter
  // wahlweise ein Knopf (Snippet action). compact ist die Zeile in einer Tafel ohne Symbol und Innenrand.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ title?: string, text: string, icon?: string, iconVariant?: 'solid' | 'regular', compact?: boolean,
   *   class?: string, action?: import('svelte').Snippet }}
   */
  let { title, text, icon = 'inbox', iconVariant = 'solid', compact = false, class: className = '', action } = $props();
</script>

{#if compact}
  <p data-el="atelier/empty-state" class={['text-at-status text-at-text-3', className]}>
    {#if title}<b class="font-semibold text-at-text-2">{title}</b>{' '}{/if}{text}
  </p>
{:else}
  <div data-el="atelier/empty-state" class={['grid min-w-0 place-items-center gap-at-l6 px-at-l12 py-[calc(1.5rem*var(--at-faktor))] text-center text-at-status text-at-text-3', className]}>
    <Icon name={icon} variant={iconVariant} class="text-[calc(1.375rem*var(--at-faktor))]" />
    {#if title}<p class="text-at-basis font-semibold text-at-text-2">{title}</p>{/if}
    <p class="max-w-[calc(18rem*var(--at-faktor))]">{text}</p>
    {#if action}<div class="flex flex-wrap justify-center gap-at-l6 pt-at-l2">{@render action()}</div>{/if}
  </div>
{/if}
