<script>
  // Mitteilungen (?seite=mitteilungen): Titelzeile, Liste mit Kopf (Filter nach Art als Segment mit Zahlen, Alle
  // gelesen), ungelesene zuerst sichtbar. Leere Arten sind im Segment gesperrt.
  import { TitleRow, ListPanel, Segmented, Button, Tooltip, Counter } from '@designkatalog/dateiregie';
  import NotificationList from '../parts/NotificationList.svelte';
  import { net, unreadNotifications, markAllNotifications } from '../lib/social.svelte.js';
  import { notificationKinds } from '../data.js';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();

  let kind = $state('alle');
  const countOf = (k) => net.notifications.filter((n) => n.kind === k).length;
  const options = $derived([
    { value: 'alle', label: 'Alle', count: net.notifications.length },
    ...Object.entries(notificationKinds).map(([k, v]) => ({ value: k, label: v.label, icon: v.icon, count: countOf(k), disabled: !countOf(k) })),
  ]);
  const items = $derived(kind === 'alle' ? net.notifications : net.notifications.filter((n) => n.kind === kind));
  const unread = $derived(unreadNotifications());
</script>

<div class="grid min-w-0 content-start gap-3">
  <TitleRow title="Mitteilungen" text="Wer auf deine Beiträge reagiert, dir folgt oder dich erwähnt.">
    <span class="text-dr-marke text-dr-text-2"><Counter value={unread} tone={unread ? 'akzent' : 'leise'} /> neu</span>
  </TitleRow>
  <ListPanel title="{items.length} Mitteilungen" label="Mitteilungen">
    {#snippet tools()}
      <Segmented {options} bind:value={kind} label="Art der Mitteilung" size={phone ? 'md' : 'sm'} />
      <Tooltip text={unread ? 'Alle als gelesen markieren' : 'Es gibt nichts Ungelesenes.'} reason={!unread} align="end">
        {#snippet children(attrs)}
          <Button size={phone ? 'lg' : 'sm'} icon="check-double" disabled={!unread} onclick={markAllNotifications} {...attrs}>Alle gelesen</Button>
        {/snippet}
      </Tooltip>
    {/snippet}
    <NotificationList {items} />
  </ListPanel>
</div>
