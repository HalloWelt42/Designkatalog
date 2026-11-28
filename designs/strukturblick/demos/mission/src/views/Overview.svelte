<script>
  // Übersicht des Leitstands: Missionskopf mit Titelbild und Phasen, Countdown, Messwerte als Kacheln, Bahn,
  // Systeme, letztes Telemetriepaket als Typverteilung und die jüngsten Protokolleinträge.
  import { Card, ProgressBlocks, TypeDistribution, Button, Badge, Icon } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { mission, titelbild } from '@designkatalog/demo-content';
  import Countdown from '../parts/Countdown.svelte';
  import TelemetryTile from '../parts/TelemetryTile.svelte';
  import OrbitView from '../parts/OrbitView.svelte';
  import Systems from '../parts/Systems.svelte';
  import EventLog from '../parts/EventLog.svelte';
  import { ctrl, readings, currentPhase, packet, countTypes } from '../lib/control.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { phases } from '../data.js';

  const phase = $derived(currentPhase());
  const counts = $derived(countTypes(packet()));
  const alarms = $derived(readings().filter((r) => r.status !== 'ok').length);
</script>

<div class="@container flex flex-col gap-3">
  <div class="grid grid-cols-1 gap-3 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
    <Card title={mission.name} icon="satellite" ratio="wide" class="h-full">
      {#snippet cover()}<Bild bild={titelbild('strukturblick', 'mission')} eager />{/snippet}
      {#snippet aside()}<Badge tone={alarms ? 'warn' : 'good'} font="sans">{alarms ? `${alarms} Warnung${alarms > 1 ? 'en' : ''}` : 'alles im Soll'}</Badge>{/snippet}
      <p class="m-0 mb-3 text-sb-klein text-sb-text-2">{mission.phase}, Phase {phase.index + 1} von {phases.length}</p>
      <ProgressBlocks
        blocks={phases.length}
        done={phase.index}
        share={phase.share}
        title={phase.phase.label}
        detail={phases.map((p) => p.label).join(', ')}
        label="Fortschritt der Mission"
      />
    </Card>
    <Countdown />
  </div>

  <section aria-label="Messwerte" class="grid grid-cols-1 gap-3 @sm:grid-cols-2 @2xl:grid-cols-3">
    {#each readings() as metric (metric.id)}
      <TelemetryTile {metric} />
    {/each}
  </section>

  <div class="grid grid-cols-1 gap-3 @2xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
    <Card title="Bahn" icon="route" class="h-full">
      {#snippet aside()}<Button size="sm" href={href('bahn')} iconRight="arrow-right">Bahndaten</Button>{/snippet}
      <OrbitView />
    </Card>
    <div class="flex flex-col gap-3">
      <Card title="Systeme" icon="microchip"><Systems /></Card>
      <Card title="Letztes Paket" icon="box-archive" class="flex-1">
        {#snippet aside()}<span class="font-sb-mono text-sb-marke">{Object.values(counts).reduce((a, b) => a + b, 0)} Werte</span>{/snippet}
        <TypeDistribution {counts} />
        {#snippet footer()}<Button size="sm" icon="sitemap" href={href('telemetrie')}>Im Baum zeigen</Button>{/snippet}
      </Card>
    </div>
  </div>

  <Card title="Protokoll" icon="list-ul">
    {#snippet aside()}<Button size="sm" href={href('protokoll')} iconRight="arrow-right">Alle {ctrl.log.length}</Button>{/snippet}
    <EventLog entries={ctrl.log} limit={6} label="Jüngste Protokolleinträge" />
  </Card>
</div>
