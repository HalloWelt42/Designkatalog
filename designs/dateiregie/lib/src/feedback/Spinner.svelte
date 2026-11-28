<script>
  // dateiregie/spinner - Lader (Vorgabe 1.13, C8): das Symbol fa-spinner steht still, es dreht sich nie. Mit Wort
  // daneben ("Vorschau wird berechnet") oder allein mit label als Vorlesertext. Größen klein (13 px), mittel
  // (16 px), groß (36 px wie im Leerzustand); Farbe leise oder Akzent. Für laufende Arbeit mit Fortschritt gibt es
  // den unbestimmten Balken (Progress).
  import Icon from '../foundations/Icon.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /** @type {{ label?: string, size?: 'sm' | 'md' | 'lg', tone?: 'leise' | 'akzent', class?: string, children?: import('svelte').Snippet }} */
  let { label = 'Lädt', size = 'md', tone = 'leise', class: className = '', children } = $props();

  const sizes = { sm: 'text-dr-marke', md: 'text-dr-gross', lg: 'text-[2.25rem]' };
  const tones = { leise: 'text-dr-text-3', akzent: 'text-dr-akzent' };
</script>

<span data-el="dateiregie/spinner" role="status" class={['inline-flex items-center gap-2 text-dr-klein text-dr-text-2', className]}>
  <Icon name="spinner" class={[sizes[size], tones[tone]]} />
  {#if children}{@render children()}{:else}<span class={VISUALLY_HIDDEN}>{label}</span>{/if}
</span>
