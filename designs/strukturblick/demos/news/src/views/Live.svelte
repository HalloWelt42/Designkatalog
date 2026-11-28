<script>
  // Liveticker als eigene Ansicht: Kopf mit Bezug zur Eilmeldung, alle Einträge und der Verweis auf den Überblick.
  import { Heading, Lead, Button } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { breaking } from '../stories.js';
  import LiveTicker from '../parts/LiveTicker.svelte';
</script>

<div class="flex min-w-0 flex-col gap-4">
  <header class="flex flex-col gap-1">
    <Heading level={1} variant="page" icon="tower-broadcast">Liveticker</Heading>
    <Lead>Sturmtief an der Küste. Neue Einträge erscheinen oben, etwa alle zwölf Sekunden.</Lead>
  </header>
  <LiveTicker />
  <div><Button icon="circle-info" href={href({ seite: 'artikel', id: breaking.id })} size={mode() === 'phone' ? 'lg' : 'md'}>Was heute gilt</Button></div>
</div>
