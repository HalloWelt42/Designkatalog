<script>
  // dateiregie/file-kind-badge - Schildchen für die Dateiart (Vorgabe A9): Symbol der Art und Endung klein geschrieben,
  // ohne Punkt; ohne Endung das Wort "ohne". Grund 13 % der Artfarbe auf der Fläche, Schrift in der Artfarbe.
  // Mindestbreite 68 px, damit eine Spalte ruhig steht. Die Art folgt aus der Endung, art setzt sie fest.
  // label setzt statt der Endung ein freies Wort (Kategorie, etwa "Album"), mit Artfarbe und Symbol der Art; es
  // steht, wie es geschrieben ist, nicht klein geschrieben.
  import Icon from '../foundations/Icon.svelte';
  import { ART_BY_ID, artVon } from '../foundations/arten.js';
  import { ART_BADGE, ART_BADGE_ICON } from './classes.js';

  /** @type {{ ending?: string, art?: import('../foundations/arten.js').Art, label?: string, class?: string }} */
  let { ending = '', art, label, class: className = '' } = $props();

  const kind = $derived(art ?? artVon(ending));
  const info = $derived(ART_BY_ID[kind] ?? ART_BY_ID.sonst);
  const text = $derived(label ?? (ending ? ending.replace(/^\./, '').toLowerCase() : 'ohne'));
</script>

<span data-el="dateiregie/file-kind-badge" data-art={kind} title={info.name} class={[ART_BADGE, className]}>
  <Icon name={info.icon} class={ART_BADGE_ICON} />{text}
</span>
