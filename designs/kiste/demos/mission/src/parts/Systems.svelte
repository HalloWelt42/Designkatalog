<script>
  // kiste/mission-systems - Leuchten je System auf der Nachtfläche: verbunden (Moos) heißt in Ordnung, Last (Messing)
  // heißt Warnung eines Messwerts, getrennt (leise) heißt ruht. Gefahr steht als Marke in Ochsenblut daneben. Raster
  // mit so vielen Spalten, wie in ganzen Zellen passen; kein Zustand nur über Farbe, das Wort steht immer dabei.
  import { StatusLight, Badge, EYEBROW } from '@designkatalog/kiste';
  import { systemStates } from '../lib/control.svelte.js';

  const LIGHT = { gut: 'verbunden', warn: 'last', gefahr: 'last', ruht: 'getrennt' };
  const WORD = { gut: 'in Ordnung', warn: 'Warnung', gefahr: 'Gefahr', ruht: 'ruht' };
  const systems = $derived(systemStates());
</script>

<div data-el="kiste/mission-systems" class="grid gap-2">
  <p class={[EYEBROW, 'text-ki-auf-nacht-leise']}>Systeme</p>
  <ul class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,9rem),1fr))] gap-2" aria-label="Zustand der Systeme">
    {#each systems as s (s.name)}
      <li class="grid min-h-ki-griff-klein grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-ki-2 border border-ki-nacht-linie px-3 py-1.5">
        <StatusLight state={LIGHT[s.status]}><span class="grid leading-tight"><strong class="font-semibold text-ki-auf-nacht">{s.name}</strong><small class="text-ki-klein text-ki-auf-nacht-leise">{WORD[s.status]}</small></span></StatusLight>
        {#if s.status === 'gefahr'}<Badge tone="gefahr" round label="Gefahr" />{:else if s.status === 'warn'}<Badge tone="warn" round label="Warnung" />{/if}
      </li>
    {/each}
  </ul>
</div>
