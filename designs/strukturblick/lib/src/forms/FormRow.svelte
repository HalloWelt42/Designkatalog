<script>
  // strukturblick/form-row - Zeile mit Angaben (Vorgabe E5 .ez-reihe): Felder mit Beschriftung darüber nebeneinander,
  // unten bündig, Lücke 12 px senkrecht und 16 px waagrecht; was nicht passt, bricht um. Felder tragen ihre Breite
  // selbst (Field width narrow, wide oder fest), Knöpfe stehen bündig mit den Feldern. align start richtet oben aus,
  // wenn Felder Hilfe oder Meldungen darunter tragen und deshalb unten nicht bündig wären.
  import { FORM_ROW } from './classes.js';

  /** @type {{ as?: string, align?: 'end' | 'start', class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { as = 'div', align = 'end', class: className = '', children, ...rest } = $props();

  const aligns = { end: 'items-end', start: 'items-start' };
</script>

<svelte:element this={as} data-el="strukturblick/form-row" class={[FORM_ROW, aligns[align], className]} {...rest}>
  {@render children()}
</svelte:element>
