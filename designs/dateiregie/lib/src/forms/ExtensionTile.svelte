<script>
  // dateiregie/extension-tile - Endungskachel (Vorgabe C3 .endung): 36 px hoch, Symbol der Art in der Artfarbe,
  // Endung mit Punkt (600), Anzahl rechts in Chakra Petch (500, leise). Ruhe: Tafelfläche mit 1 px Rand, Hover
  // --dr-karte-3. Gewählt ohne Ring: Tönung 14 % der Artfarbe, Schrift in der Artfarbe 600, ruhiger neutraler
  // Schatten, Zahl in der Artfarbe. Fokus als Fläche (weicher Akzent bzw. kräftigere Tönung). Die Kachel kürzt bei
  // Platzmangel die Endung, nie die Zahl; der Hinweis nennt sie ganz. Endungen, die im Ordner fehlen, tragen fa-file.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { ART_BY_ID, artVon } from '../foundations/arten.js';
  import { TILE, TILE_IDLE, TILE_SELECTED } from './classes.js';

  /**
   * @type {{
   *   ending: string, count?: number, pressed?: boolean, missing?: boolean, art?: import('../foundations/arten.js').Art,
   *   disabled?: boolean, onclick?: (event: MouseEvent) => void, class?: string, [key: string]: any
   * }}
   */
  let { ending, count = 0, pressed = false, missing = false, art, disabled = false, onclick, class: className = '', ...rest } = $props();

  const kind = $derived(missing ? 'sonst' : (art ?? artVon(ending)));
  const name = $derived(ending.replace(/^\./, '').toLowerCase());
  const hint = $derived(missing ? 'Diese Endung kommt im Ordner nicht vor' : 'Nur Dateien mit der Endung .' + name + ' (' + count + ' im Ordner)');
</script>

<button
  type="button"
  data-el="dateiregie/extension-tile"
  data-art={kind}
  aria-pressed={pressed}
  title={hint}
  {disabled}
  {onclick}
  class={[TILE, pressed ? TILE_SELECTED : TILE_IDLE, className]}
  {...rest}
>
  <Icon name={missing ? 'file' : ART_BY_ID[kind].icon} class={['text-center', !pressed && 'text-(--dr-f)']} />
  <span class="truncate">.{name}</span>
  <Counter value={count} class={pressed ? 'font-semibold' : 'font-medium text-dr-text-3'} />
</button>
