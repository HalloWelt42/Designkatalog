<script>
  // kiste/social-account - Eigenes Konto in der Seitenspalte des Verlaufs: Titelbild ganz eingepasst, Name und Kennung,
  // Beschreibung und die Zahlen als Begriffsliste; der Fuß führt zum Profil.
  import { Panel, AspectRatio, Avatar, MediaObject, Properties, Link } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { ME, me, profileOf, net } from '../lib/social.svelte.js';

  const profile = $derived(profileOf(ME));
  const picture = titelbild('kiste', 'social');
</script>

<Panel title="Dein Konto">
  <div data-el="kiste/social-account" class="grid min-w-0 gap-3">
    <AspectRatio ratio="square">
      {#snippet cover()}<Bild bild={picture} alt="Titelbild von {me.name}" eager />{/snippet}
    </AspectRatio>
    <MediaObject title={me.name} sub="@{me.handle}">
      {#snippet media()}<Avatar name={me.name} tone="tinte" status="verbunden" statusLabel="angemeldet" />{/snippet}
    </MediaObject>
    <p class="ki-umbruch text-ki-klein text-ki-tinte-weich">{net.bio}</p>
    <Properties
      label="Zahlen zum Konto"
      items={[
        { key: 'Beiträge', value: profile.posts.toLocaleString('de-DE') },
        { key: 'Folgende', value: profile.followers.toLocaleString('de-DE') },
        { key: 'Folgt', value: net.following.length.toLocaleString('de-DE') },
      ]}
    />
  </div>
  {#snippet footer()}<Link href={href('profil', ME)} iconRight="chevron-right">Zum Profil</Link>{/snippet}
</Panel>
