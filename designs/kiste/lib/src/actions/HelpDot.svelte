<script>
  // kiste/help-dot - Hilfepunkt (B9, C9): das blaue i (fa-circle-info in --ki-hilfe) immer direkt hinter einer
  // Beschriftung. Rechner: Kreis 18, Hover --ki-hilfe-flaeche, title zeigt den Satz. Telefon und Tablet: Tippfläche
  // 44 x 44, braucht in der Zeile durch negativen Außenrand nur den Platz des Zeichens. Öffnet die Hilfe zum Thema
  // (onclick; expanded meldet ein offenes Hilfefenster). label ist Pflicht ("Hilfe zur Beschreibung").
  import Icon from '../foundations/Icon.svelte';
  import { HELP_DOT } from './classes.js';

  /** @type {{ label: string, expanded?: boolean, class?: string, [key: string]: any }} */
  let { label, expanded, class: className = '', ...rest } = $props();
</script>

<button
  type="button"
  data-el="kiste/help-dot"
  aria-label={label}
  aria-expanded={expanded}
  title={label}
  class={[HELP_DOT, className]}
  {...rest}
>
  <Icon name="circle-info" />
</button>
