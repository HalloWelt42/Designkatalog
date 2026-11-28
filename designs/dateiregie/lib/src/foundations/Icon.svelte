<script>
  // dateiregie/icon - Symbol aus Font Awesome Free (Vorgabe 6.2): Stil solid, regular nur für Ordner offen,
  // Lesezeichen und Auge. Erbt Größe und Farbe. Ohne label rein schmückend (aria-hidden), mit label ein Bild mit Namen.
  // Es dreht sich nie (1.13: auch das Warten zeigt fa-spinner still).
  /**
   * @type {{ name: string, variant?: 'solid' | 'regular', label?: string, fixed?: boolean, class?: string }}
   */
  let { name, variant = 'solid', label, fixed = false, class: className = '' } = $props();

  const styles = { solid: 'fa-solid', regular: 'fa-regular' };
</script>

<i
  data-el="dateiregie/icon"
  class={[styles[variant], `fa-${name}`, fixed && 'fa-fw', className]}
  aria-hidden={label ? undefined : 'true'}
  role={label ? 'img' : undefined}
  aria-label={label}
></i>
