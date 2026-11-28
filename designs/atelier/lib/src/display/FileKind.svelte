<script>
  // atelier/file-kind - Typmarke einer Datei (Seite Dateiverwaltung): Symbol in der Farbe der Dateiart, dahinter die
  // Endung in Chakra Petch 10,5 px. Als Schildchen (Vorgabe) auf 14 % der Artfarbe, plain nur Symbol und Endung,
  // iconOnly nur das Symbol mit Namen der Art für Vorleser. Farbe nur an Symbol und Schildchen, nie als Fläche.
  import Icon from '../foundations/Icon.svelte';
  import { ART_BY_ID, artVon, endungVon } from './arten.js';
  import { FILE_KIND_BASE, FILE_KIND_TAG } from './classes.js';

  /**
   * @type {{ name?: string, art?: import('./arten.js').Art, plain?: boolean, iconOnly?: boolean, class?: string }}
   */
  let { name = '', art, plain = false, iconOnly = false, class: className = '' } = $props();

  const kind = $derived(ART_BY_ID[art ?? artVon(name)] ?? ART_BY_ID.sonst);
  const ending = $derived(art === 'ordner' ? '' : endungVon(name));
</script>

{#if iconOnly}
  <span data-el="atelier/file-kind" class={['inline-flex shrink-0', kind.text, className]} title={kind.name}>
    <Icon name={kind.icon} variant={kind.iconVariant} label={kind.name} fixed />
  </span>
{:else}
  <span
    data-el="atelier/file-kind"
    style={plain ? undefined : `--at-f: var(${kind.farbe})`}
    class={[FILE_KIND_BASE, !plain && FILE_KIND_TAG, className]}
    title={kind.name}
  >
    <Icon name={kind.icon} variant={kind.iconVariant} class={kind.text} />
    <span class="font-at-zahl text-at-mass font-semibold text-at-text-2">{ending || kind.name}</span>
  </span>
{/if}
