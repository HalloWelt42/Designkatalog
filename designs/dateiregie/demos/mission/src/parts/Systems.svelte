<script>
  // dateiregie/mission-systems - Systemübersicht: Teilsysteme im Raster in ganzen Teilen, je Zelle Leuchte, Name und
  // Zustand als Wort; Warnungen der Messwerte färben ihr System mit (Form der Leuchte spricht zusätzlich zur Farbe).
  import { Panel, Raster, StatusLight } from '@designkatalog/dateiregie';
  import { systemStates } from '../lib/control.svelte.js';
  import { STATUS } from '../data.js';

  const list = $derived(systemStates());
  const issues = $derived(list.filter((s) => s.status === 'warn' || s.status === 'crit').length);
</script>

<div data-el="dateiregie/mission-systems" class="h-full min-w-0">
  <Panel title="Systeme" icon="microchip">
    {#snippet head()}
      <span class="text-dr-marke text-dr-text-2">{issues ? `${issues} mit Warnung` : 'alle im Soll'}</span>
    {/snippet}
    <Raster teile={2}>
      {#each list as s (s.name)}
        <div class="grid min-h-dr-h3 min-w-0 content-center gap-px rounded-dr-r2 bg-dr-bereich px-3 py-1.5">
          <StatusLight tone={STATUS[s.status].light}><span class="min-w-0 text-dr-klein font-semibold">{s.name}</span></StatusLight>
          <span class="pl-[15px] text-dr-marke text-dr-text-2">{STATUS[s.status].label}</span>
        </div>
      {/each}
    </Raster>
  </Panel>
</div>
