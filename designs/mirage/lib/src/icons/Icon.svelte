<script>
  // mirage/icon - allgemeines Symbol (Font Awesome, solid oder regular).
  // Die prägenden Eigenformen des Designs (Duoton, Sternchen, Pfeil) liegen als eigene SVG-Bauteile daneben.
  import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
  import '@fortawesome/fontawesome-free/css/solid.min.css';
  import '@fortawesome/fontawesome-free/css/regular.min.css';

  /** @type {{ name: string, variant?: 'solid' | 'regular', class?: string, label?: string }} */
  let { name, variant = 'solid', class: className = '', label = '' } = $props();
</script>

<i
  data-el="mirage/icon"
  class={[`fa-${variant}`, `fa-${name}`, className]}
  role={label ? 'img' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
></i>
