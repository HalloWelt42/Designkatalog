<script>
  // kiste/mission-stations - Bodenstationen: je Station Leuchte (Kontakt verbunden, sonst getrennt), Name, Höhe über
  // dem Horizont in Grad und als Balken; die Hauptverbindung trägt eine Marke, andere Stationen mit Kontakt lassen sich
  // als Hauptverbindung wählen, ohne Kontakt gesperrt mit Grund. Die Höhe folgt der Missionszeit.
  import { Panel, StatusLight, Badge, Button, Progress } from '@designkatalog/kiste';
  import { ctrl, stationStates, setPrimary } from '../lib/control.svelte.js';

  const list = $derived(stationStates());
</script>

<Panel title="Bodenstationen">
  <ul data-el="kiste/mission-stations" class="grid gap-3">
    {#each list as s (s.id)}
      <li class="grid gap-2 border-b border-dashed border-ki-papier-linie pb-3 last:border-b-0 last:pb-0">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <StatusLight state={s.contact ? 'verbunden' : 'getrennt'}><strong class="font-semibold">{s.name}</strong></StatusLight>
          {#if ctrl.primary === s.id}
            <Badge tone="gut" icon="tower-broadcast">Hauptverbindung</Badge>
          {:else}
            <Button size="sm" icon="tower-broadcast" disabled={!s.contact} reason="Unter dem Horizont" onclick={() => setPrimary(s.id)}>Als Hauptverbindung</Button>
          {/if}
        </div>
        <Progress
          value={Math.max(0, Math.round((s.elevation / 90) * 100))}
          tone={s.contact ? 'gut' : 'tinte'}
          label="Höhe {s.elevation.toLocaleString('de-DE')} Grad"
          detail={s.contact ? 'Kontakt' : 'unter dem Horizont, wartet'}
        />
      </li>
    {/each}
  </ul>
</Panel>
