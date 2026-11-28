<script>
  // atelier/icon - Symbol aus Font Awesome Free (Vorgabe 6.2): Stil solid, regular nur für Ordner, Ebene neu,
  // Papierkorb, Quadrat, Kreis mit Punkt und Fensterskizze. Erbt Größe und Farbe. Ohne label rein schmückend
  // (aria-hidden), mit label ein Bild mit Namen. spin dreht (nur der laufende Auftrag, 1.13); bei weniger Bewegung
  // steht es still (styles/base.css).
  /**
   * @type {{ name: string, variant?: 'solid' | 'regular', label?: string, fixed?: boolean, spin?: boolean, class?: string }}
   */
  let { name, variant = 'solid', label, fixed = false, spin = false, class: className = '' } = $props();

  const styles = { solid: 'fa-solid', regular: 'fa-regular' };
</script>

<i
  data-el="atelier/icon"
  class={[styles[variant], `fa-${name}`, fixed && 'fa-fw', spin && 'fa-spin', className]}
  aria-hidden={label ? undefined : 'true'}
  role={label ? 'img' : undefined}
  aria-label={label}
></i>
