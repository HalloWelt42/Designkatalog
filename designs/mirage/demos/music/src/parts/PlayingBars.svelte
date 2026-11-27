<script>
  // Zeichen für den laufenden Titel: drei Balken, die beim Abspielen springen und angehalten ruhen.
  /** @type {{ playing?: boolean, class?: string }} */
  let { playing = false, class: className = '' } = $props();
</script>

<span data-el="mirage/music-playing-bars" class={['inline-flex h-3.5 items-end gap-[2px] text-violet-600 dark:text-violet-300', className]} aria-hidden="true">
  {#each [0.55, 1, 0.75] as height, i (i)}
    <span class={['eq-bar block w-[3px] rounded-full bg-current', playing && 'is-on']} style:height="{height * 100}%" style:animation-delay="{i * 150}ms"></span>
  {/each}
</span>

<style>
  .eq-bar {
    transform-origin: bottom;
  }
  .is-on {
    animation: eq-jump 0.9s ease-in-out infinite alternate;
  }
  @keyframes eq-jump {
    0% {
      transform: scaleY(0.35);
    }
    100% {
      transform: scaleY(1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .is-on {
      animation: none;
    }
  }
</style>
