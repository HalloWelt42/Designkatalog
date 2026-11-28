<script>
  // Mehr (Telefon): weitere Bereiche als Menü.
  import { PhoneMenu } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { saved } from '../lib/store.svelte.js';
  import { friends, player } from '../data.js';

  const online = friends.filter((f) => f.status === 'online').length;
  const groups = $derived([
    {
      title: 'Spielhalle',
      items: [
        { icon: 'ranking-star', label: 'Ranglisten', meta: 'Woche, Monat, Gesamt', href: href('ranglisten') },
        { icon: 'user-group', label: 'Freunde', meta: `${online} online`, count: friends.length, href: href('freunde') },
        { icon: 'bookmark', label: 'Gemerkt', meta: 'Spiele auf der Merkliste', count: saved.ids.length, href: href('bibliothek', 'gemerkt') },
      ],
    },
    {
      title: 'Konto',
      items: [{ icon: 'user', label: player.person?.name ?? player.name, meta: `Stufe ${player.level}, ${player.hours.toLocaleString('de-DE')} h gespielt` }],
    },
  ]);
</script>

<PhoneMenu {groups} wrap class="-mx-3 -mt-3" />
