<script>
  // atelier/divider - Trenner (A11) in --at-rand-stark: senkrecht in Leisten nach dem Werkzeugnamen (1 px, Rand 6 px 4 px),
  // waagrecht in Menüs (1 px, Abstand 4 px) und als Abschnitt in Tafeln (Linie oben, darunter 6 px).
  /** @type {{ orientation?: 'horizontal' | 'vertical' | 'section', class?: string }} */
  let { orientation = 'horizontal', class: className = '' } = $props();
</script>

{#if orientation === 'vertical'}
  <span
    data-el="atelier/divider"
    role="separator"
    aria-orientation="vertical"
    class={['mx-at-l4 my-at-l6 block w-px flex-none self-stretch bg-at-rand-stark', className]}
  ></span>
{:else if orientation === 'section'}
  <hr data-el="atelier/divider" class={['mt-at-l4 mb-at-l6 h-0 border-0 border-t border-at-rand-stark', className]} />
{:else}
  <hr data-el="atelier/divider" class={['my-at-l4 h-px border-0 bg-at-rand-stark', className]} />
{/if}
