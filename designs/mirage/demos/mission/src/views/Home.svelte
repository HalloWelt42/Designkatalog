<script>
  // Startansicht des Leitstands. Telefon: gestapelt, Kopf mit Zeit, Countdown und Alarmen zuerst, dann Werte,
  // Bahn, Systeme, Protokoll, Stationen, Besatzung. Tablet: Werte dreispaltig, darunter zwei Spalten mit dem
  // Protokoll rechts. Rechner: dichtes Leitstand-Raster (Systeme, Stationen und Besatzung links, Bahn mittig,
  // Protokoll rechts, Besatzung quer darunter). Die Anordnung steht in den Rasterbereichen im Stil-Block.
  import { Container } from '@designkatalog/mirage';
  import MissionHeader from '../parts/MissionHeader.svelte';
  import TelemetryTile from '../parts/TelemetryTile.svelte';
  import OrbitView from '../parts/OrbitView.svelte';
  import SystemsGrid from '../parts/SystemsGrid.svelte';
  import GroundStations from '../parts/GroundStations.svelte';
  import EventLog from '../parts/EventLog.svelte';
  import CrewPanel from '../parts/CrewPanel.svelte';
  import { missionState } from '../lib/mission.svelte.js';

  /** @type {{ section?: string }} */
  let { section = $bindable('leitstand') } = $props();

  const telemetry = $derived(missionState.telemetry);
  const warnings = $derived(telemetry.filter((r) => r.status !== 'ok').length);
  const SECTIONS = ['leitstand', 'telemetrie', 'bahn', 'protokoll'];

  // Bereich im Blick für die untere Leiste
  $effect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id);
        section = SECTIONS.find((id) => visible.has(id)) ?? section;
      },
      { rootMargin: '-80px 0px -55% 0px' },
    );
    SECTIONS.map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  });
</script>

<Container class="pt-2 pb-28 lg:pb-16">
  <div class="console grid gap-4 xl:gap-5">
    <div id="leitstand" class="area-head scroll-mt-24"><MissionHeader /></div>

    <section id="telemetrie" class="area-tele @container scroll-mt-24" aria-labelledby="telemetrie-title">
      <div class="mb-3 flex items-baseline justify-between gap-3 px-1">
        <h2 id="telemetrie-title" class="font-semibold text-gray-900 dark:text-white">Telemetrie</h2>
        <p class="text-xs text-gray-500 tabular-nums dark:text-gray-400">
          {telemetry.length} Werte, {warnings ? `${warnings} mit Warnung` : 'alle nominal'} · jede Sekunde neu
        </p>
      </div>
      <!-- drei und sechs Spalten nur, wenn der Bereich auch in rem breit genug ist (bei 100 % ab md und xl stets),
           bei großer Schrift bleiben die Kacheln so breit genug für Bezeichnung und Zustand -->
      <ul class="grid grid-cols-2 gap-3 md:@min-[40rem]:grid-cols-3 xl:@min-[66rem]:grid-cols-6 xl:gap-4">
        {#each telemetry as reading (reading.id)}
          <li class="flex *:w-full"><TelemetryTile {reading} /></li>
        {/each}
      </ul>
    </section>

    <OrbitView class="area-orbit" />
    <SystemsGrid class="area-sys" />
    <EventLog class="area-log" />
    <GroundStations class="area-sta" />
    <CrewPanel class="area-crew" />
  </div>
</Container>

<style>
  /* Telefon: alles untereinander in der Reihenfolge des Quelltexts, Protokoll mit eigener Höhe */
  .console {
    grid-template-columns: minmax(0, 1fr);
  }
  .console :global(.area-log) {
    max-height: 28rem;
  }
  @media (min-width: 48rem) {
    /* ab Tablet zählt das Protokoll nicht zur Zeilenhöhe: es füllt seinen Bereich und rollt in sich */
    .console :global(.area-log) {
      max-height: none;
      contain: size;
      min-height: 20rem;
    }
    .area-head {
      grid-area: head;
    }
    .area-tele {
      grid-area: tele;
    }
    .console :global(.area-orbit) {
      grid-area: orbit;
    }
    .console :global(.area-sys) {
      grid-area: sys;
    }
    .console :global(.area-log) {
      grid-area: log;
    }
    .console :global(.area-sta) {
      grid-area: sta;
    }
    .console :global(.area-crew) {
      grid-area: crew;
    }
    /* Tablet: Protokoll rechts neben Systemen, Stationen und Besatzung */
    .console {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-areas:
        'head head'
        'tele tele'
        'orbit orbit'
        'sys log'
        'sta log'
        'crew log';
    }
  }
  /* kleiner Rechner: Bahn und Protokoll nebeneinander, darunter Systeme und Stationen, Besatzung quer */
  @media (min-width: 64rem) {
    .console {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      grid-template-areas:
        'head head'
        'tele tele'
        'orbit log'
        'sys sta'
        'crew crew';
    }
  }
  /* Rechner: dichtes Leitstand-Raster in drei Spalten */
  @media (min-width: 80rem) {
    .console {
      grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) minmax(0, 3fr);
      grid-template-areas:
        'head head head'
        'tele tele tele'
        'sys orbit log'
        'sta orbit log'
        'crew crew log';
    }
  }
</style>
