<script>
  // Rechte Spalte: Bodenstationen und Besatzung am Boden.
  import { Card, ListGroup, Avatar } from '@designkatalog/strukturblick';
  import { mission, personById } from '@designkatalog/demo-content';
  import Stations from '../parts/Stations.svelte';
  import { stationStates } from '../lib/control.svelte.js';

  const crew = mission.crew.map((c) => ({ id: c.id, label: personById(c.id).name, meta: c.role }));
  const contacts = $derived(stationStates().filter((s) => s.contact).length);
</script>

<div class="flex flex-col gap-3 pt-3">
  <Card title="Bodenstationen">
    {#snippet aside()}<span class="font-sb-mono text-sb-marke">{contacts} von 3</span>{/snippet}
    <Stations />
  </Card>
  <Card title="Besatzung am Boden">
    <ListGroup wrap items={crew} label="Besatzung am Boden">
      {#snippet lead(item)}<Avatar label={item.label} size="sm" />{/snippet}
    </ListGroup>
  </Card>
</div>
