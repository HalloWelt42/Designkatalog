<script>
  // Rechte Spalte (Inspektor): eigenes Konto, Trends als wählbare Verteilung (filtert den Verlauf), Vorschläge.
  import { Card, Distribution, Avatar, Counter } from '@designkatalog/strukturblick';
  import { social, personById } from '@designkatalog/demo-content';
  import Suggestions from '../parts/Suggestions.svelte';
  import { net, ME, profileOf, setTrend } from '../lib/social.svelte.js';
  import { route, href, navigate } from '../lib/router.svelte.js';

  const me = personById(ME);
  const profile = $derived(profileOf(ME));
  const items = social.trends.map(([label, count]) => ({ label, count }));
</script>

<div class="flex flex-col gap-3 pt-3">
  <Card title="Angemeldet" href={href('profil', ME)}>
    <div class="flex items-center gap-3">
      <Avatar label={me.name} />
      <div class="flex min-w-0 flex-col">
        <span class="truncate font-semibold">{me.name}</span>
        <span class="truncate font-sb-mono text-sb-marke text-sb-text-3">@{me.handle}</span>
      </div>
    </div>
    <p class="m-0 mt-2 flex gap-4 text-sb-klein text-sb-text-2">
      <span><Counter value={profile.followers} tone="strong" /> Folgende</span>
      <span><Counter value={profile.following} tone="strong" /> folgt</span>
    </p>
  </Card>
  <Card title="Trends">
    {#snippet aside()}<Counter value={items.length} />{/snippet}
    <Distribution
      {items}
      mono
      selected={net.trend}
      onselect={(item) => {
        setTrend(item.label);
        if (route.page !== 'start') navigate(href('start'));
      }}
    />
  </Card>
  <Card title="Vorschläge">
    <Suggestions />
  </Card>
</div>
