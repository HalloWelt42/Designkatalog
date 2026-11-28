<script>
  // Zeitanzeige der Transportleiste: Zeit des Abspielkopfs als große Zahl (Chakra Petch 18 px, Zehntel) auf --at-feld,
  // daneben Takt und Schlag. Feste Ziffernbreiten, damit nichts springt; für Vorleser ein ruhiger Text ohne Ansage
  // bei jedem Bild.
  import { projekt } from '../lib/projekt.svelte.js';
  import { zeitText } from '../data.js';
</script>

<div
  data-el="atelier/tonschnitt-zeit"
  class="inline-flex h-[calc(1.75rem*var(--at-faktor))] flex-none items-center gap-at-l10 border border-at-rand bg-at-feld px-at-l8 whitespace-nowrap"
  role="group"
  aria-label="Zeit {zeitText(projekt.playhead)}, Takt {projekt.taktText}"
>
  <span class="font-at-zahl text-at-kennzahl leading-none font-semibold tabular-nums" aria-hidden="true">{zeitText(projekt.playhead)}</span>
  <span class="grid leading-none" aria-hidden="true">
    <span class="text-at-winzig text-at-text-3 uppercase">Takt</span>
    <span class="font-at-zahl text-at-zahl tabular-nums">{projekt.taktText}</span>
  </span>
</div>
