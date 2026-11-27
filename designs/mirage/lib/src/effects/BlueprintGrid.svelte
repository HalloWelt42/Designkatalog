<script>
  // mirage/blueprint-grid - Zeichenblatt-Dekor (Vorgabe C33): 20 px Karoraster am rechten Rand, nach links
  // ab 30 % ausgeblendet; mit guides zusätzlich Hilfslinien links (Strichellinie 8 px Strich, 8 px Lücke,
  // eine durchgehende Linie) und oben (waagrechte Strichellinie). Die Fläche braucht relative overflow-hidden,
  // ihr Inhalt relative z-10.
  /** @type {{ guides?: boolean, class?: string }} */
  let { guides = true, class: className = '' } = $props();
</script>

<div data-el="mirage/blueprint-grid" class={['pointer-events-none absolute inset-0', className]} aria-hidden="true">
  <div class="pointer-events-none absolute inset-y-0 right-0 z-0 h-full w-[520px] text-gray-300 md:w-[620px] dark:text-white/7">
    <div
      class="h-full w-full [background-image:linear-gradient(to_right,currentColor_0_1px,transparent_1px),linear-gradient(to_bottom,currentColor_0_1px,transparent_1px)] mask-l-from-30% [background-size:20px_100%,100%_20px] [background-position:0.5px_0,0_0.5px] bg-repeat [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat]"
    ></div>
  </div>
  {#if guides}
    <div class="pointer-events-none absolute inset-y-0 left-6 z-20 w-px text-gray-300 dark:text-white/10">
      <div
        class="h-full w-px [background-image:linear-gradient(to_bottom,currentColor_0_8px,transparent_8px_16px)] [background-size:100%_16px] [background-position:0_0.5px] bg-repeat"
      ></div>
    </div>
    <div class="pointer-events-none absolute inset-y-0 left-10 z-20 w-px text-gray-300 dark:text-white/10">
      <div class="h-full w-px bg-current [background-position:0_0.5px]"></div>
    </div>
    <div class="pointer-events-none absolute inset-x-0 top-7 z-20 h-px text-gray-300 dark:text-white/10">
      <div
        class="h-px w-full [background-image:linear-gradient(to_right,currentColor_0_8px,transparent_8px_16px)] [background-size:16px_100%] [background-position:0.5px_0] bg-repeat"
      ></div>
    </div>
  {/if}
</div>
