<script>
  // mirage/light-beams - Bündel aus feinen senkrechten Lichtstrichen (Vorgabe D7).
  // Je Strich 2 x 480 px, Abstand 8 px, unten weiß 50 % nach oben transparent (dunkel weiß 5 %).
  // Oben rechts gespiegelt (Licht kommt von oben), unten links gerade; das Bündel blendet zur Mitte hin aus.
  /** @type {{ corner?: 'top-right' | 'bottom-left', count?: number, class?: string }} */
  let { corner = 'top-right', count = 50, class: className = '' } = $props();

  const frames = {
    'top-right': 'pointer-events-none absolute top-0 right-0 -z-18 mask-l-from-30%',
    'bottom-left': 'pointer-events-none absolute bottom-0 left-0 -z-18 mask-r-from-30%',
  };
</script>

<div data-el="mirage/light-beams" class={[frames[corner], className]} aria-hidden="true">
  <div class={corner === 'top-right' ? '-scale-x-100 -scale-y-100' : ''}>
    <div class="flex gap-2">
      {#each { length: count }, i (i)}
        <div class="h-120 w-0.5 bg-gradient-to-t from-white/50 to-transparent dark:from-white/5"></div>
      {/each}
    </div>
  </div>
</div>
