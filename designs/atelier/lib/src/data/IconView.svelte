<script>
  // atelier/icon-view - Symbolansicht (G6 .at-symbole): Raster auf --at-feld, Kacheln mindestens 88 px breit (mal
  // Schriftfaktor), Lücke 4 px, Innenrand 6 px. Je Kachel das Symbol der Dateiart in deren Farbe (28 px) oder eine
  // Vorschau über das Snippet thumb (4/3 mit 1 px Rand), darunter der Name 11,5 px mittig, höchstens zwei Zeilen, an jeder
  // Stelle umbrechend. Mehrfachauswahl aus atelier/selection: Klick, Befehlstaste, Umschalt, Aufziehen, Pfeile,
  // Befehlstaste-A, Esc; Enter und Doppelklick öffnen (onopen). Gewählt --at-wahl, Überfahren --at-hover. Leer zeigt
  // einen Satz, was zu tun ist. size setzt die Kachelbreite in px bei Faktor 1 (Vorgabe 88, etwa 64 bis 160);
  // Symbol und Vorschau wachsen im selben Verhältnis mit, der Name bleibt 11,5 px.
  import Icon from '../foundations/Icon.svelte';
  import EmptyState from '../feedback/EmptyState.svelte';
  import { ART_BY_ID, artVon } from '../display/arten.js';
  import SelectionArea from './SelectionArea.svelte';

  /**
   * @typedef {{ id: string, label: string, art?: import('../display/arten.js').Art, meta?: string }} IconItem
   * @type {{ items: IconItem[], selected?: string[], label: string, size?: number, onopen?: (id: string) => void, empty?: string,
   *   class?: string, thumb?: import('svelte').Snippet<[IconItem]> }}
   */
  let { items, selected = $bindable([]), label, size = 88, onopen, empty = 'Der Ordner ist leer. Dateien hierher ziehen oder Datei wählen.', class: className = '', thumb } = $props();

  /** Kachelmaß als Marke am Raster; Symbol, Symbolfeld und Vorschau rechnen daraus (bei 88 px: 28, 42, 56 px) */
  const tile = $derived(`${Math.max(48, size) / 16}rem`);

  const kind = (it) => ART_BY_ID[it.art ?? artVon(it.label)] ?? ART_BY_ID.sonst;
</script>

<div data-el="atelier/icon-view" style:--at-kachel={tile} class={['min-w-0 border border-at-rand bg-at-feld', className]}>
  {#if items.length}
    <SelectionArea
      {items}
      bind:selected
      {label}
      {onopen}
      class="grid grid-cols-[repeat(auto-fill,minmax(calc(var(--at-kachel)*var(--at-faktor)),1fr))] content-start gap-at-l4 p-at-l6"
    >
      {#snippet item({ item: it, selected: on })}
        {@const k = kind(it)}
        <div class={['flex h-full cursor-default flex-col items-center gap-at-l4 px-at-l4 py-at-l6 text-center text-at-status', on ? 'bg-at-wahl text-at-text' : 'hover:bg-at-hover']}>
          {#if thumb && it.art === 'bild'}
            <span class="block aspect-[4/3] w-[calc(var(--at-kachel)*0.636*var(--at-faktor))] overflow-hidden border border-at-rand bg-at-flaeche [&_img]:pointer-events-none [&_img]:size-full [&_img]:object-cover">{@render thumb(it)}</span>
          {:else}
            <span class="grid h-[calc(var(--at-kachel)*0.477*var(--at-faktor))] place-items-center">
              <Icon name={k.icon} variant={k.iconVariant} class={['text-[calc(var(--at-kachel)*0.318*var(--at-faktor))]', k.text]} />
            </span>
          {/if}
          <span class="line-clamp-2 min-w-0 at-umbruch">{it.label}</span>
          {#if it.meta}<span class="font-at-zahl text-at-einheit whitespace-nowrap text-at-text-3">{it.meta}</span>{/if}
        </div>
      {/snippet}
    </SelectionArea>
  {:else}
    <EmptyState icon="folder-open" iconVariant="regular" text={empty} />
  {/if}
</div>
