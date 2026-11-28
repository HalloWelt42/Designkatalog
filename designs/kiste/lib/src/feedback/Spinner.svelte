<script>
  // kiste/spinner - Lader (Abschnitt 4): Symbol fa-rotate (wie "läuft" in den Vorgängen) in --ki-tinte-leise, dreht
  // sich in 1 s gleichmäßig, nur ohne verringerte Bewegung; sonst steht es, und das Wort "lädt" bleibt sichtbar.
  // size klein (Symbol klein), grund (Symbol), gross (Symbol riesig, für eine ganze Fläche). label ist das Wort daneben
  // und der Vorlesertext; hideLabel zeigt nur das Symbol (das Wort bleibt für Vorleser und bei verringerter Bewegung).
  import Icon from '../foundations/Icon.svelte';

  /** @type {{ label?: string, size?: 'klein' | 'grund' | 'gross', hideLabel?: boolean, class?: string }} */
  let { label = 'lädt', size = 'grund', hideLabel = false, class: className = '' } = $props();

  const sizes = { klein: 'text-ki-icon-klein', grund: 'text-ki-icon', gross: 'text-ki-icon-riesig' };
</script>

<span data-el="kiste/spinner" role="status" class={['inline-flex items-center gap-2 text-ki-klein text-ki-tinte-leise', size === 'gross' && 'flex-col', className]}>
  <Icon name="rotate" spin class={[sizes[size], 'motion-reduce:animate-none']} />
  <span class={hideLabel && 'sr-only motion-reduce:not-sr-only'}>{label}</span>
</span>
