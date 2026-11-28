<script>
  // Übersicht: Titelzeile, Aktionsleiste mit Kennzahlen, Telemetrie-Kacheln, daneben Countdown und Missionskarte,
  // darunter Systeme und Bodenstationen und die letzten Einträge des Protokolls.
  import { TitleRow, ActionBar, ToggleButton, Button, Grid, Card, Avatar, Progress, ListPanel } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { mission, personById, initials, titelbild } from '@designkatalog/demo-content';
  import TelemetryTile from '../parts/TelemetryTile.svelte';
  import Countdown from '../parts/Countdown.svelte';
  import Systems from '../parts/Systems.svelte';
  import Stations from '../parts/Stations.svelte';
  import EventLog from '../parts/EventLog.svelte';
  import { ctrl, readings, reading, metricById, warnings, currentPhase, toggleHold } from '../lib/control.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ phone?: boolean, onburn: () => void, onplan: () => void }} */
  let { phone = false, onburn, onplan } = $props();

  const r = (id) => reading(metricById(id));
  const stats = $derived([
    { label: 'Höhe km', value: r('alt').text, tone: 'akzent' },
    { label: 'Tempo km/s', value: r('vel').text },
    { label: 'Treibstoff %', value: r('fuel').text },
    { label: 'Warnungen', value: warnings().length, tone: warnings().length ? 'warn' : 'leise' },
  ]);
  const phase = $derived(currentPhase());
  const heroImage = titelbild('dateiregie', 'mission');
</script>

<TitleRow title="Übersicht" text="{mission.name} auf dem {mission.phase}. Alle Werte kommen live im Sekundentakt." />

<ActionBar {stats} note={ctrl.holding ? 'Planen ist gesperrt, solange der Countdown hält.' : undefined}>
  {#snippet actions()}
    {#if phone}
      <ToggleButton pressed={ctrl.holding} onchange={toggleHold} icon={ctrl.holding ? 'play' : 'pause'} size="lg" aria-label={ctrl.holding ? 'Fortsetzen' : 'Halten'} title={ctrl.holding ? 'Fortsetzen' : 'Halten'} class="w-dr-h3 px-0" />
      <Button variant="primary" icon="rocket" size="lg" disabled={ctrl.holding} onclick={onburn}>Korrektur planen</Button>
    {:else}
      <ToggleButton pressed={ctrl.holding} onchange={toggleHold} icon={ctrl.holding ? 'play' : 'pause'}>{ctrl.holding ? 'Fortsetzen' : 'Halten'}</ToggleButton>
      <Button variant="primary" icon="rocket" disabled={ctrl.holding} onclick={onburn}>Bahnkorrektur planen</Button>
    {/if}
  {/snippet}
</ActionBar>

<div class="@container min-w-0">
  <div class="grid gap-3 @min-[56rem]:grid-cols-[minmax(0,1fr)_20rem]">
    <Grid cols={{ base: 1, '@sm': 2, '@3xl': 3 }} gap={3}>
      {#each readings() as m (m.id)}<TelemetryTile reading={m} />{/each}
    </Grid>
    <div class="grid content-start gap-3 @min-[38rem]:grid-cols-2 @min-[56rem]:grid-cols-1">
      <Countdown {onplan} />
      <Card title={mission.name} eyebrow="Phase {phase.phase.label}" text={phase.phase.text} ratio="video">
        {#snippet cover()}<Bild bild={heroImage} alt="Gasriese mit Wolkenbändern, Titelbild des Leitstands" />{/snippet}
        <div class="grid gap-1 pt-1">
          <Progress value={phase.share} label="Fortschritt der Phase {phase.phase.label}" showValue />
        </div>
        {#snippet meta()}
          {#each mission.crew as c (c.id)}
            {@const p = personById(c.id)}
            <span class="flex items-center gap-2"><Avatar initials={initials(p.name)} label="{p.name}, {c.role}" size="sm" />{c.role}</span>
          {/each}
        {/snippet}
      </Card>
    </div>
  </div>
</div>

<div class="@container min-w-0">
  <div class="grid items-stretch gap-3 @min-[44rem]:grid-cols-2">
    <Systems />
    <Stations />
  </div>
</div>

<ListPanel title="Letzte Einträge im Logbuch">
  {#snippet tools()}<Button size="sm" href={href('protokoll')} iconRight="arrow-right">Ganzes Logbuch</Button>{/snippet}
  <EventLog entries={ctrl.log.slice(0, 5)} compact={phone} caption="Letzte Einträge" />
</ListPanel>
