<script>
  // atelier/spinner - Lader (B4, G8): Symbol fa-spinner, das sich dreht (bei weniger Bewegung steht es still), mit dem
  // Wort daneben ("Lädt Ebenen", "Leitstelle rechnet"). Ton erbt, leise oder flieder (alles über die Leitstelle).
  // Größen sm (11,5 px, Statuszeile), md (12,5 px, Tafel) und lg (Symbol 22 px über dem Wort, für leere Flächen).
  // role status; ohne sichtbares Wort (labelHidden) liest der Vorleser label.
  import Icon from '../foundations/Icon.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @type {{ label: string, labelHidden?: boolean, tone?: 'inherit' | 'leise' | 'flieder', size?: 'sm' | 'md' | 'lg', class?: string }}
   */
  let { label, labelHidden = false, tone = 'inherit', size = 'md', class: className = '' } = $props();

  const tones = { inherit: '', leise: 'text-at-text-3', flieder: 'text-at-flieder' };
  const sizes = {
    sm: 'inline-flex items-center gap-at-l5 text-at-status',
    md: 'inline-flex items-center gap-at-l6 text-at-basis',
    lg: 'inline-flex flex-col items-center gap-at-l6 text-at-status [&>i]:text-[calc(1.375rem*var(--at-faktor))]',
  };
</script>

<span data-el="atelier/spinner" role="status" class={[sizes[size], 'whitespace-nowrap', tones[tone], className]}>
  <Icon name="spinner" spin />
  <span class={labelHidden && VISUALLY_HIDDEN}>{label}</span>
</span>
