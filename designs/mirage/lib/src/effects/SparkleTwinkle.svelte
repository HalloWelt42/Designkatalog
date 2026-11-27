<script>
  // mirage/sparkle-twinkle - vierzackiges Sternchen (eigene Zeichnung, Viewbox 40 x 40, gefüllt, currentColor).
  // motion: turn (dreht 180 Grad in 3 s linear und beginnt von vorn; wirkt durch die Symmetrie wie Dauerdrehung),
  // ping, spin, pulse (Funkeln der Werbekarten) oder none. Bei reduzierter Bewegung steht es still.
  import { loop } from './loop.js';

  /** @type {{ motion?: 'turn' | 'ping' | 'spin' | 'pulse' | 'none', class?: string }} */
  let { motion = 'none', class: className = 'size-4 text-gray-500' } = $props();

  const pulses = {
    turn: '',
    ping: 'motion-safe:animate-ping',
    spin: 'motion-safe:animate-spin',
    pulse: 'motion-safe:animate-pulse',
    none: '',
  };
  const turning = $derived(
    motion === 'turn' ? { to: { rotate: 180 }, duration: 3, ease: 'linear', yoyo: false } : { enabled: false },
  );
</script>

<svg
  data-el="mirage/sparkle-twinkle"
  class={[className, pulses[motion]]}
  viewBox="0 0 40 40"
  fill="none"
  aria-hidden="true"
  use:loop={turning}
>
  <path d="M20 1c1.2 9.8 8.2 16.8 19 19-10.8 2.2-17.8 9.2-19 19-1.2-9.8-8.2-16.8-19-19C11.8 17.8 18.8 10.8 20 1Z" fill="currentColor" />
</svg>
