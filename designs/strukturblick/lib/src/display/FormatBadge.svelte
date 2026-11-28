<script>
  // strukturblick/format-badge - Formatmarke eines Dokuments (JSON, CSV, YAML, NDJSON, TSV, XML, Schema)
  // im Akzentton. Mit icon steht das Formatsymbol davor. Namen und Symbole kommen aus formats.js.
  import Icon from '../foundations/Icon.svelte';
  import { FORMATS } from './formats.js';
  import { BADGE_BASE, BADGE_TONES, BADGE_FONTS } from './classes.js';

  /** @type {{ format: string, icon?: boolean, font?: 'inherit' | 'sans' | 'mono', class?: string }} */
  let { format, icon = false, font = 'inherit', class: className = '' } = $props();

  const info = $derived(FORMATS[format] ?? { label: format.toUpperCase(), icon: 'file' });
</script>

<span data-el="strukturblick/format-badge" class={[BADGE_BASE, BADGE_TONES.accent, BADGE_FONTS[font], className]}>
  {#if icon}<Icon name={info.icon} />{/if}
  {info.label}
</span>
