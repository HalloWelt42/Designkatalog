<script>
  // dateiregie/eyebrow - Überzeile als Etikett (Vorgabe 1.9, .etikett): 13 px 600 Nebentext, wahlweise mit Symbol,
  // ohne Großbuchstaben und Sperrung. tone akzent setzt die Schrift in den Akzent, etwa über einem Schritt.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ icon?: string, iconVariant?: 'solid' | 'regular', tone?: 'neutral' | 'akzent', as?: string, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { icon, iconVariant = 'solid', tone = 'neutral', as = 'p', class: className = '', children } = $props();

  const tones = { neutral: '', akzent: 'text-dr-akzent' };
</script>

<svelte:element this={as} data-el="dateiregie/eyebrow" class={['dr-etikett flex items-center gap-2', tones[tone], className]}>
  {#if icon}<Icon name={icon} variant={iconVariant} />{/if}{@render children()}
</svelte:element>
