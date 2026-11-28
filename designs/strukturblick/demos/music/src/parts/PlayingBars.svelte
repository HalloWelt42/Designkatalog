<script>
  // Zeichen für den laufenden Titel: drei kantige Balken im Akzent, die beim Abspielen pegeln und angehalten ruhen.
  // Bei reduzierter Bewegung stehen sie still.
  /** @type {{ playing?: boolean, class?: string }} */
  let { playing = false, class: className = '' } = $props();
</script>

<span
  data-el="strukturblick/music-playing-bars"
  role="img"
  aria-label={playing ? 'Läuft gerade' : 'Angehalten'}
  class={['inline-flex h-[0.9em] items-end gap-[2px]', className]}
>
  {#each [0.55, 1, 0.75] as height, i (i)}
    <span class={['pegel block w-[3px] bg-sb-akzent-flaeche', playing && 'laeuft']} style:height="{height * 100}%" style:animation-delay="{i * 140}ms"></span>
  {/each}
</span>

<style>
  .pegel {
    transform-origin: bottom;
  }
  .laeuft {
    animation: pegel 0.7s ease-in-out infinite alternate;
  }
  @keyframes pegel {
    from {
      transform: scaleY(0.3);
    }
    to {
      transform: scaleY(1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .laeuft {
      animation: none;
    }
  }
</style>
