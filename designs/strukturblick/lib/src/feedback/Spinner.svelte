<script>
  // strukturblick/spinner - Lader (Vorgabe H6, .ki-wartet): drehendes Symbol in acht Schritten mit Satz, was gerade
  // geschieht ("Das Modell denkt nach"). inline steht im Text, block ist die Wartezeile mit 12 px Innenrand in Grundschrift.
  // Bei reduzierter Bewegung ruht das Symbol. Rolle status, damit Vorleser den Satz hören.
  import Icon from '../foundations/Icon.svelte';

  /** @type {{ label?: string, variant?: 'inline' | 'block', class?: string, children?: import('svelte').Snippet }} */
  let { label = 'Lädt', variant = 'inline', class: className = '', children } = $props();
</script>

<span
  data-el="strukturblick/spinner"
  role="status"
  class={[variant === 'block' ? 'flex items-center gap-3 p-3 text-sb-gross' : 'inline-flex items-center gap-2 text-sb-klein text-sb-text-2', className]}
>
  <Icon name="spinner" spin class="text-sb-akzent motion-reduce:[animation:none]" />
  <span>{#if children}{@render children()}{:else}{label}{/if}</span>
</span>
