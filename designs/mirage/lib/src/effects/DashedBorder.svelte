<script>
  // mirage/dashed-border - gestrichelter Rahmen der Schichtdiagramme (Vorgabe 6.1): SVG-Rechteck als
  // Hintergrund, Strich 3 px, Muster 4 / 10, eckige Enden, Radius 8 px. Farbe wie in der Vorlage fest #333,
  // auch im Dunkelmodus.
  /** @type {{ class?: string, children: import('svelte').Snippet }} */
  let { class: className = 'grid place-items-center gap-2 px-2 pt-3.5 pb-4.5', children } = $props();

  const frame =
    "url(\"data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%23333' stroke-width='3' stroke-dasharray='4%2c 10' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e\")";
</script>

<div data-el="mirage/dashed-border" class={['rounded-lg', className]} style:background-image={frame}>
  {@render children()}
</div>
