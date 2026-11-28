<script>
  // strukturblick/mission-stations - Bodenstationen: Lampe (Kontakt oder unter dem Horizont), Name, Höhe über dem
  // Horizont in Mono mit Balken, Hauptverbindung als Marke oder Knopf zum Umschalten (nur mit Kontakt).
  import { StatusDot, Meter, Button, Badge } from '@designkatalog/strukturblick';
  import { ctrl, stationStates, setPrimary } from '../lib/control.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  const list = $derived(stationStates());
</script>

<ul data-el="strukturblick/mission-stations" class="m-0 flex list-none flex-col p-0">
  {#each list as s (s.id)}
    <li class="flex flex-col gap-1.5 py-2 sb-linie-unten">
      <div class="flex items-center gap-2">
        <StatusDot tone={s.contact ? 'good' : 'idle'} label={s.contact ? 'Kontakt' : 'kein Kontakt'} />
        <span class="min-w-0 flex-1 text-sb-klein font-semibold">{s.name}</span>
        <span class="font-sb-mono text-sb-klein whitespace-nowrap tabular-nums">{s.elevation}°</span>
      </div>
      <Meter value={Math.max(0, s.elevation)} max={62} size="xs" tone={s.contact ? 'good' : 'muted'} label="Höhe über dem Horizont" />
      <div class="flex flex-wrap items-center gap-2">
        <span class="flex-1 text-sb-marke whitespace-nowrap text-sb-text-3">{s.contact ? 'Kontakt' : 'unter dem Horizont'}</span>
        {#if ctrl.primary === s.id}
          <Badge tone="accent" icon="tower-broadcast" font="sans">Hauptverbindung</Badge>
        {:else}
          <Button size={viewport.wide ? 'sm' : 'lg'} icon="tower-broadcast" disabled={!s.contact} onclick={() => setPrimary(s.id)}>Umschalten</Button>
        {/if}
      </div>
    </li>
  {/each}
</ul>
