<script>
  // mirage/icon - allgemeines Symbol (Font Awesome, solid oder regular), Größe über size, gleiche Breite über fixed.
  // Die prägenden Eigenformen des Designs (Duoton, Sternchen, Pfeil) liegen als eigene SVG-Bauteile daneben.
  import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
  import '@fortawesome/fontawesome-free/css/solid.min.css';
  import '@fortawesome/fontawesome-free/css/regular.min.css';

  /** @type {{ name: string, variant?: 'solid' | 'regular', size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2x' | '3x', fixed?: boolean, class?: string, label?: string }} */
  let { name, variant = 'solid', size = 'md', fixed = false, class: className = '', label = '' } = $props();

  // Größen über die Klassen der Symbolschrift (deren Regeln stehen außerhalb der Tailwind-Ebenen und gewinnen sonst)
  const sizes = { xs: 'fa-xs', sm: 'fa-sm', md: '', lg: 'fa-lg', xl: 'fa-xl', '2x': 'fa-2x', '3x': 'fa-3x' };
</script>

<i
  data-el="mirage/icon"
  class={[`fa-${variant}`, `fa-${name}`, sizes[size], fixed && 'fa-fw', className]}
  role={label ? 'img' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
></i>
