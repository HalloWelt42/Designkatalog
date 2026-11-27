<script>
  // Rastergrund hinter Inhalten (Vorgabe 6.1).
  // mirage/grid-backdrop - Werbeblock: 40 px Raster aus 1 px Linien (schwarz 5 %, dunkel zusätzlich weiß 3 %),
  //   ganze Ebene 20 % deckend, füllt die Fläche.
  // mirage/grid-backdrop-radial - Markenseite: 64 px Raster (Linie schwarz bzw. weiß 10 %), radial von oben
  //   ab 50 % ausgeblendet, mittig über dem Kopf, 220 / 280 / 340 px hoch.
  /** @type {{ variant?: 'spotlight' | 'radial', class?: string }} */
  let { variant = 'spotlight', class: className = '' } = $props();

  const lines = (color) =>
    `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`;
</script>

{#if variant === 'radial'}
  <div
    data-el="mirage/grid-backdrop-radial"
    aria-hidden="true"
    class={[
      'pointer-events-none absolute -top-5 left-1/2 z-0 h-[220px] w-[min(92vw,66rem)] -translate-x-1/2 [--grid-line:rgba(0,0,0,0.1)] mask-radial-from-50% mask-radial-farthest-side mask-radial-at-top sm:h-[280px] lg:h-[340px] dark:[--grid-line:rgba(255,255,255,0.1)]',
      className,
    ]}
    style:background-image="linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px), linear-gradient(to right, var(--grid-line) 1px, transparent 1px)"
    style:background-size="64px 64px"
  ></div>
{:else}
  <div data-el="mirage/grid-backdrop" aria-hidden="true" class={['pointer-events-none absolute inset-0 -z-10 opacity-20', className]}>
    <div class="absolute inset-0" style:background-image={lines('rgba(0,0,0,0.05)')} style:background-size="40px 40px"></div>
    <div class="absolute inset-0 hidden dark:block" style:background-image={lines('rgba(255,255,255,0.03)')} style:background-size="40px 40px"></div>
  </div>
{/if}
