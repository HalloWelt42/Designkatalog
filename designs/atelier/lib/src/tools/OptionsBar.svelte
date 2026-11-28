<script>
  // atelier/options-bar - Optionsleiste des Werkzeugs (B4 .wb-optionen mit Umbruch, Vorgabe 7.13): vorn der
  // Werkzeugname (Symbol 24 x 24 auf --at-flaeche, Wort 600) und ein Trenner, dahinter die Optionen des Werkzeugs
  // (Snippet children, je Option OPTION: Beschriftung --at-text-2 und Feld), rechts der Rechenort ("Im Browser" leise,
  // "Leitstelle" in Flieder) und höchstens ein Hauptknopf (Snippet end). Bei vielen Optionen oder großer Schrift bricht
  // sie um (Lücke 4 px 10 px, mindestens 36 px), nichts wird abgeschnitten. note nennt einen Sperrgrund als Satz
  // rechts neben dem Werkzeugnamen (F3). Pfeiltasten wandern durch die Knöpfe (Werkzeugleiste).
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import Divider from '../layout/Divider.svelte';
  import Toolbar from './Toolbar.svelte';
  import { TOOL_NAME, TOOL_NAME_ICON } from './classes.js';

  /**
   * @type {{
   *   tool: string, icon: string, iconVariant?: 'solid' | 'regular', place?: 'browser' | 'leitstelle' | 'keiner',
   *   placeTitle?: string, note?: string, class?: string, children?: import('svelte').Snippet, end?: import('svelte').Snippet
   * }}
   */
  let { tool, icon, iconVariant = 'solid', place = 'browser', placeTitle, note, class: className = '', children, end } = $props();
</script>

<Toolbar data-el="atelier/options-bar" label={`Optionen: ${tool}`} variant="leiste" class={className}>
  <span class={TOOL_NAME} title={tool}>
    <span class={TOOL_NAME_ICON}><Icon name={icon} variant={iconVariant} /></span>{tool}
  </span>
  <Divider orientation="vertical" class="mx-0" />
  {#if note}<span class="text-at-basis text-at-text-2">{note}</span>{/if}
  {@render children?.()}
  <span class="ml-auto inline-flex flex-none items-center gap-at-l6">
    {#if place === 'browser'}
      <Badge plain icon="microchip" title={placeTitle ?? 'Rechnet im Browser'}>Im Browser</Badge>
    {:else if place === 'leitstelle'}
      <Badge plain tone="flieder" icon="server" title={placeTitle ?? 'Rechnet über die Leitstelle'}>Leitstelle</Badge>
    {/if}
    {@render end?.()}
  </span>
</Toolbar>
