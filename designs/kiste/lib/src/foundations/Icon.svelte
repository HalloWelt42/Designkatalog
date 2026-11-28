<script>
  // kiste/icon - Symbol aus Font Awesome Free (Vorgabe 6.2): Stil solid, regular nur ausnahmsweise. Erbt Größe und
  // Farbe. Ohne label rein schmückend (aria-hidden, 13 in Abschnitt 7), mit label ein Bild mit Namen.
  // spin dreht es (Lader "läuft"); bei verringerter Bewegung steht es still (Regel der Symbolschrift).
  /**
   * @type {{ name: string, variant?: 'solid' | 'regular', label?: string, fixed?: boolean, spin?: boolean, class?: string }}
   */
  let { name, variant = 'solid', label, fixed = false, spin = false, class: className = '' } = $props();

  const styles = { solid: 'fa-solid', regular: 'fa-regular' };
</script>

<i
  data-el="kiste/icon"
  class={[styles[variant], `fa-${name}`, fixed && 'fa-fw', spin && 'fa-spin', className]}
  aria-hidden={label ? undefined : 'true'}
  role={label ? 'img' : undefined}
  aria-label={label}
></i>
