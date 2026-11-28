<script>
  // strukturblick/icon - Symbol aus Font Awesome Free (Vorgabe 6): Stil solid, einzige Ausnahme regular (freies Optionsfeld).
  // Erbt Größe und Farbe. Ohne label rein schmückend (aria-hidden), mit label ein Bild mit Namen.
  // spin dreht in acht Schritten (Warten); bei reduzierter Bewegung ruht es (Font Awesome beachtet das selbst).
  /**
   * @type {{ name: string, variant?: 'solid' | 'regular', label?: string, fixed?: boolean, spin?: boolean, class?: string }}
   */
  let { name, variant = 'solid', label, fixed = false, spin = false, class: className = '' } = $props();

  const styles = { solid: 'fa-solid', regular: 'fa-regular' };
</script>

<i
  data-el="strukturblick/icon"
  class={[styles[variant], `fa-${name}`, fixed && 'fa-fw', spin && 'fa-spin-pulse', className]}
  aria-hidden={label ? undefined : 'true'}
  role={label ? 'img' : undefined}
  aria-label={label}
></i>
