<script>
  // Mitteilungen: Auswahl Alle, Ungelesen, Erwähnungen; alle als gelesen markieren; Leerzustand je Auswahl.
  import { Button, EmptyState, Segmented } from '@designkatalog/mirage';
  import NotificationList from '../parts/NotificationList.svelte';
  import { social } from '../lib/social.svelte.js';

  let filter = $state('all');

  const options = $derived([
    { value: 'all', label: 'Alle' },
    { value: 'unread', label: 'Ungelesen', badge: social.unreadNotifications ? String(social.unreadNotifications) : undefined },
    { value: 'mention', label: 'Erwähnungen' },
  ]);

  const items = $derived(
    social.notifications.filter((n) => (filter === 'unread' ? !n.read : filter === 'mention' ? n.kind === 'mention' : true)),
  );

  const empty = {
    all: { icon: 'bell', title: 'Keine Mitteilungen', text: 'Wenn dir jemand folgt oder auf deine Beiträge reagiert, steht es hier.' },
    unread: { icon: 'check-double', title: 'Alles gelesen', text: 'Neue Mitteilungen erscheinen hier, sobald etwas passiert.' },
    mention: { icon: 'at', title: 'Keine Erwähnungen', text: 'Wenn dich jemand mit @elif.a erwähnt, siehst du es hier.' },
  };
</script>

<div class="space-y-4">
  <div class="flex items-center justify-between gap-3">
    <h1 class="hidden text-2xl font-bold text-gray-800 md:block dark:text-white">Mitteilungen</h1>
    <Segmented {options} bind:value={filter} label="Mitteilungen zeigen" class="max-md:w-full max-md:[&>button]:flex-1 max-md:[&>button]:min-h-11 max-md:[&>button]:px-2" />
  </div>
  <div class="flex justify-end">
    <Button variant="text" size="sm" icon="check-double" disabled={!social.unreadNotifications} class="max-md:min-h-11" onclick={() => social.markAllRead()}>
      Alle als gelesen markieren
    </Button>
  </div>

  {#if items.length}
    <NotificationList {items} />
  {:else}
    {@const e = empty[filter]}
    <EmptyState icon={e.icon} title={e.title}>{e.text}</EmptyState>
  {/if}
</div>
