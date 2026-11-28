<script>
  // Mitteilungen: Auswahl nach Art, "Alle gelesen" und die Liste.
  import { Segmented, Button } from '@designkatalog/strukturblick';
  import NotificationList from '../parts/NotificationList.svelte';
  import { net, markRead, unreadNotifications } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  let filter = $state('alle');
  const options = [
    { value: 'alle', label: 'Alle' },
    { value: 'like', label: 'Gefällt mir' },
    { value: 'comment', label: 'Kommentare' },
    { value: 'follow', label: 'Folgen' },
    { value: 'mention', label: 'Erwähnungen' },
  ];
  const items = $derived(filter === 'alle' ? net.notifications : net.notifications.filter((n) => n.kind === filter));
</script>

<div class="flex flex-col gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <Segmented {options} bind:value={filter} label="Art der Mitteilung" size={viewport.wide ? 'md' : 'lg'} wrap={!viewport.wide} scroll={viewport.wide} class="min-w-0" />
    <Button icon="check-double" size={viewport.wide ? 'md' : 'lg'} disabled={!unreadNotifications()} onclick={() => markRead()} class="ml-auto">Alle gelesen</Button>
  </div>
  <div class="bg-sb-panel sb-erhaben"><NotificationList {items} /></div>
</div>
