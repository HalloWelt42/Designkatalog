<script>
  // mirage/diamond-divider - Rauten-Trennlinie (Vorgabe 6.1): 2 px Linie mit je einer um 45 Grad gedrehten
  // 6 px Raute an beiden Enden, hell gray-200 90 %, dunkel #242734. Gleitet beim Hereinrollen 5 px von rechts
  // herein (0.7 s, power1.out).
  import { reveal } from './reveal.js';

  /** @type {{ animate?: boolean, class?: string }} */
  let { animate = true, class: className = 'pt-3.5 pb-3' } = $props();
</script>

<div
  data-el="mirage/diamond-divider"
  class={['flex items-center', className]}
  aria-hidden="true"
  use:reveal={{ x: 5, duration: 0.7, ease: 'power1.out', enabled: animate }}
>
  <div class="size-1.5 shrink-0 rotate-45 bg-gray-200/90 dark:bg-[#242734]"></div>
  <div class="h-0.5 w-full bg-gray-200/90 dark:bg-[#242734]"></div>
  <div class="size-1.5 shrink-0 rotate-45 bg-gray-200/90 dark:bg-[#242734]"></div>
</div>
