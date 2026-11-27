<script>
  // mirage/form-grid - Raster für Felder nebeneinander: auf Telefonen eine Spalte, ab sm zwei oder drei,
  // Abstand 24 px wie zwischen den Feldern. Einzelne Felder spannen mit class="sm:col-span-2" über die Breite.

  /** @type {{ cols?: 2 | 3, class?: string, children: import('svelte').Snippet }} */
  let { cols = 2, class: className = '', children } = $props();

  const colsCls = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3' };
</script>

<div data-el="mirage/form-grid" class={['grid grid-cols-1 gap-6', colsCls[cols], className]}>
  {@render children()}
</div>
