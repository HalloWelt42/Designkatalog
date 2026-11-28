<script>
  // Liveticker: Titelzeile, der ganze Ticker mit Schalter und "Jetzt holen", daneben das Wetter. Solange die
  // Ansicht offen ist, gelten alle Einträge als gesehen.
  import { TitleRow, PanelRow } from '@designkatalog/dateiregie';
  import { live, markSeen } from '../lib/state.svelte.js';
  import LiveTicker from '../parts/LiveTicker.svelte';
  import WeatherPanel from '../parts/WeatherPanel.svelte';
  import BreakingAlert from '../parts/BreakingAlert.svelte';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();

  $effect(() => {
    void live.entries.length;
    markSeen();
  });
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <BreakingAlert phone={layout === 'phone'} />
  <TitleRow title="Liveticker" text="Sturmtief an der Küste: alle Einträge seit dem frühen Morgen, neueste oben." />
  <PanelRow>
    <LiveTicker full phone={layout === 'phone'} />
    <WeatherPanel />
  </PanelRow>
</div>
