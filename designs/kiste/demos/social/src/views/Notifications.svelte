<script>
  // Mitteilungen: Filter nach Art als Pillen mit Zahl, darunter die Liste; "Alle gelesen" nimmt die Marken weg
  // (gesperrt mit Grund, wenn nichts ungelesen ist).
  import { Segmented, Button, Heading, Lead } from '@designkatalog/kiste';
  import { net, unreadNotifications, markAllNotifications } from '../lib/social.svelte.js';
  import { notificationKinds } from '../data.js';
  import NotificationList from '../parts/NotificationList.svelte';

  /** @type {{ phone: boolean }} */
  let { phone } = $props();

  let kind = $state('alle');
  const options = $derived([
    { value: 'alle', label: 'Alle', count: net.notifications.length },
    ...Object.entries(notificationKinds).map(([value, k]) => ({ value, label: k.label, icon: k.icon, count: net.notifications.filter((n) => n.kind === value).length })),
  ]);
  const items = $derived(kind === 'alle' ? net.notifications : net.notifications.filter((n) => n.kind === kind));
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Mitteilungen</Heading>
    <Lead><b>{unreadNotifications()}</b> neu von <b>{net.notifications.length}</b></Lead>
  </div>
{/if}
<div class="flex flex-wrap items-center justify-between gap-3">
  <Segmented bind:value={kind} {options} look="pills" label="Art der Mitteilung" />
  {#if phone}
    <Button icon="check-double" disabled={!unreadNotifications()} reason="Alles schon gelesen" onclick={markAllNotifications}>Alle gelesen</Button>
  {/if}
</div>
<NotificationList {items} />
