<script>
  // Verlauf (Startansicht): oben Suche und Wahl "Alle" oder "Folge ich", ein gesetztes Schlagwort als Pille zum
  // Entfernen; darunter die Beiträge. Seitenspalte (Rechner, Tablet breit) mit eigenem Konto, Schlagwörtern und
  // Vorschlägen; schmal rückt sie unter die Beiträge. ?id= springt zu einem Beitrag.
  import { tick, untrack } from 'svelte';
  import { Grid, Stack, Panel, SearchInput, Segmented, Chip, ToggleButton, EmptyState, Button, Heading, Lead } from '@designkatalog/kiste';
  import { social } from '@designkatalog/demo-content';
  import { route } from '../lib/router.svelte.js';
  import { net, feedPosts, setTrend, unreadNotifications } from '../lib/social.svelte.js';
  import PostCard from '../parts/PostCard.svelte';
  import AccountPanel from '../parts/AccountPanel.svelte';
  import Suggestions from '../parts/Suggestions.svelte';

  /** @type {{ phone: boolean, oncompose: () => void, onopenmedia: (items: { id: string, caption: string }[], index: number) => void }} */
  let { phone, oncompose, onopenmedia } = $props();

  const posts = $derived(feedPosts());
  const filtered = $derived(!!(net.query.trim() || net.trend || net.feed !== 'alle'));

  function reset() {
    net.query = '';
    net.trend = '';
    net.feed = 'alle';
  }

  // ?id= führt zu einem Beitrag: Filter lösen, damit er sichtbar ist, dann hinrollen
  $effect(() => {
    const id = route.id;
    if (!id) return;
    untrack(() => {
      if (!posts.some((p) => p.id === id)) reset();
    });
    tick().then(() => document.getElementById(`beitrag-${id}`)?.scrollIntoView({ block: 'start' }));
  });
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Verlauf</Heading>
    <Lead><b>{posts.length}</b> Beiträge, <b>{unreadNotifications()}</b> Mitteilungen neu</Lead>
  </div>
  <Button block icon="pen" onclick={oncompose}>Was gibt es Neues?</Button>
{/if}

<div class="@container grid gap-3">
  <div class="grid gap-3 @[40rem]:grid-cols-[minmax(0,1fr)_auto] @[40rem]:items-end">
    <SearchInput bind:value={net.query} label="Beiträge durchsuchen" placeholder="Suchen" />
    <Segmented
      bind:value={net.feed}
      label="Welche Beiträge"
      full={phone}
      options={[
        { value: 'alle', label: 'Alle', icon: 'earth-europe' },
        { value: 'folge', label: 'Folge ich', icon: 'user-check' },
      ]}
    />
  </div>
  {#if net.trend}
    <p class="flex flex-wrap items-center gap-2 text-ki-klein text-ki-tinte-leise">
      Gefiltert nach <Chip label={net.trend} icon="hashtag" tone="messing" onremove={() => (net.trend = '')} removeLabel="Schlagwort {net.trend} entfernen" />
    </p>
  {/if}
</div>

<Grid pattern="detail">
  <Stack gap={4}>
    {#each posts as post (post.id)}
      <PostCard {post} {onopenmedia} />
    {:else}
      <EmptyState icon="magnifying-glass" title="Kein Beitrag passt" text="Suche, Schlagwort oder Auswahl lassen nichts übrig.">
        {#snippet action()}<Button icon="rotate-left" onclick={reset}>Filter zurücksetzen</Button>{/snippet}
      </EmptyState>
    {/each}
  </Stack>
  {#snippet side()}
    <AccountPanel />
    <Panel title="Schlagwörter">
      <div class="flex flex-wrap gap-2" role="group" aria-label="Verlauf nach Schlagwort filtern">
        {#each social.trends as [tag, count] (tag)}
          <ToggleButton shape="pill" size="sm" pressed={net.trend === tag} {count} onchange={() => setTrend(tag)}>{tag}</ToggleButton>
        {/each}
      </div>
      {#if filtered}
        <Button variant="quiet" size="sm" icon="rotate-left" onclick={reset}>Alle Filter lösen</Button>
      {/if}
    </Panel>
    <Suggestions />
  {/snippet}
</Grid>
