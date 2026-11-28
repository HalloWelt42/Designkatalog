<script>
  // dateiregie/mission-stations - Bodenstationen: je Station Leuchte, Name und Lage, Höhe über dem Horizont als Zahl und
  // Balken; die Hauptverbindung trägt ein Akzentschildchen, andere Stationen mit Kontakt einen Knopf zum Umschalten,
  // Stationen unter dem Horizont ein leises Schildchen.
  import { Panel, StatusLight, Progress, Badge, Button } from '@designkatalog/dateiregie';
  import { ctrl, stationStates, setPrimary } from '../lib/control.svelte.js';

  const list = $derived(stationStates());
</script>

<div data-el="dateiregie/mission-stations" class="h-full min-w-0">
  <Panel title="Bodenstationen" icon="satellite-dish">
    <ul class="m-0 grid list-none gap-0 p-0">
      {#each list as s (s.id)}
        <li class="grid gap-2 py-2 [&+&]:border-t [&+&]:border-dr-rand">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <StatusLight tone={s.contact ? 'gut' : 'aus'}>
              <span class="font-semibold dr-umbruch">{s.name}</span>
              <span class="dr-zahl text-dr-marke text-dr-text-3">{s.place}</span>
            </StatusLight>
            {#if ctrl.primary === s.id}
              <Badge tone="akzent" icon="tower-broadcast">Hauptverbindung</Badge>
            {:else if s.contact}
              <Button size="sm" icon="right-left" onclick={() => setPrimary(s.id)}>Umschalten</Button>
            {:else}
              <Badge tone="ring" icon="moon">Kein Kontakt</Badge>
            {/if}
          </div>
          <div class="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-3">
            <Progress value={Math.max(0, (s.elevation / 62) * 100)} tone={s.contact ? 'akzent' : 'info'} label="Höhe über dem Horizont, {s.name}" />
            <span class="dr-zahl text-right text-dr-klein whitespace-nowrap">{s.elevation}°</span>
          </div>
        </li>
      {/each}
    </ul>
  </Panel>
</div>
