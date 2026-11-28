<script>
  // kiste/grid-pattern - Hintergrundmuster (Abschnitt 4, h-huelle:12-15): das Karoraster der Vorgabe als Ebene unter
  // einem Block auf jeder Papierstufe, nicht nur als Seitengrund (dafür foundations/paper). Linien 1 px in
  // --ki-raster-linie (leise) oder --ki-papier-linie (deutlich), Weite 32 px (grob) oder 16 px (fein). fade lässt das
  // Raster zum Rand hin auslaufen (Maske nur auf der Ebene, der Inhalt bleibt voll). Keine Breite, Innenrand über class.
  /**
   * @type {{ surface?: 'papier' | 'weich' | 'tief', strength?: 'leise' | 'deutlich', spacing?: 'grob' | 'fein',
   *   fade?: boolean, as?: string, class?: string, children?: import('svelte').Snippet }}
   */
  let { surface = 'papier', strength = 'leise', spacing = 'grob', fade = false, as = 'div', class: className = '', children } = $props();

  const SURFACES = { papier: 'bg-ki-papier', weich: 'bg-ki-papier-weich', tief: 'bg-ki-papier-tief' };
  const LINES = { leise: 'var(--ki-raster-linie)', deutlich: 'var(--ki-papier-linie)' };
  const SPACINGS = { grob: 'var(--ki-raster-weite)', fein: 'calc(var(--ki-raster-weite) / 2)' };

  const image = $derived(`linear-gradient(${LINES[strength]} 1px, transparent 1px), linear-gradient(90deg, ${LINES[strength]} 1px, transparent 1px)`);
  const size = $derived(`${SPACINGS[spacing]} ${SPACINGS[spacing]}`);
  const mask = $derived(fade ? 'radial-gradient(ellipse at center, #000 40%, transparent 85%)' : undefined);
</script>

<svelte:element this={as} data-el="kiste/grid-pattern" class={['relative isolate min-w-0 overflow-hidden rounded-ki-2 border border-ki-papier-linie', SURFACES[surface], className]}>
  <span
    class="pointer-events-none absolute inset-0 -z-10"
    aria-hidden="true"
    style:background-image={image}
    style:background-size={size}
    style:mask-image={mask}
    style:-webkit-mask-image={mask}
  ></span>
  {@render children?.()}
</svelte:element>
