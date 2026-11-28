<script>
  // Verlauf (Startansicht): Titelzeile, Aktionsleiste mit Kennzahlen und der Wahl Alle oder Folge ich, Neuer Beitrag,
  // aktive Filter als Chips, die Beiträge und daneben (breit) oder darunter (schmal) Vorschläge und Gemerkt.
  // Ohne Suche im Kopf (Tablet, Telefon) steht sie in der Fläche; am Telefon auch die Schlagwörter, der Beitrag klappt
  // als Tafel auf.
  import { TitleRow, ActionBar, Segmented, Chip, EmptyState, Button, Collapse, SearchInput, Panel, ToggleButton, Counter } from '@designkatalog/dateiregie';
  import { social } from '@designkatalog/demo-content';
  import { tick } from 'svelte';
  import PostCard from '../parts/PostCard.svelte';
  import Composer from '../parts/Composer.svelte';
  import Suggestions from '../parts/Suggestions.svelte';
  import SavedList from '../parts/SavedList.svelte';
  import { route } from '../lib/router.svelte.js';
  import { net, feedPosts, setTrend, unreadNotifications, unreadMessages } from '../lib/social.svelte.js';

  /** @type {{ phone?: boolean, search?: boolean, onopenmedia?: (images: string[], index: number) => void }} */
  let { phone = false, search = false, onopenmedia } = $props();

  const posts = $derived(feedPosts());
  const filtered = $derived(!!(net.trend || net.query.trim() || net.feed !== 'alle'));
  let composeOpen = $state(false);

  const feedOptions = $derived([
    { value: 'alle', label: 'Alle', icon: 'globe' },
    { value: 'folge', label: 'Folge ich', icon: 'user-check' },
  ]);

  function reset() {
    net.trend = '';
    net.query = '';
    net.feed = 'alle';
  }

  /** Zu einem Beitrag rollen (Verweis ?id=, Gemerkt) */
  async function show(id) {
    if (!posts.some((p) => p.id === id)) reset();
    await tick();
    document.getElementById(`beitrag-${id}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  $effect(() => {
    if (route.id) show(route.id);
  });

  async function write() {
    composeOpen = true;
    await tick();
    document.getElementById('neuer-beitrag')?.focus();
  }
</script>

<div class="@container min-w-0">
  <div class="grid gap-3 @min-[46rem]:grid-cols-[minmax(0,1fr)_17rem] @min-[62rem]:grid-cols-[minmax(0,1fr)_20rem]">
    <div class="grid min-w-0 content-start gap-3">
      <TitleRow title="Verlauf" text="Neues von Leuten, denen du folgst, und aus der Runde." />

      <ActionBar
        label="Überblick und Auswahl"
        stats={[
          { label: 'Im Verlauf', value: posts.length },
          { label: 'Mitteilungen', value: unreadNotifications(), tone: unreadNotifications() ? 'akzent' : 'leise' },
          { label: 'Ungelesen', value: unreadMessages(), tone: unreadMessages() ? 'warn' : 'leise' },
          { label: 'Gemerkt', value: net.saved.length, tone: 'leise' },
        ]}
      >
        {#snippet actions()}
          <Segmented options={feedOptions} bind:value={net.feed} label="Verlauf zeigen" />
          {#if phone}<Button variant="primary" size="lg" icon="pen" onclick={write}>Schreiben</Button>{/if}
        {/snippet}
      </ActionBar>

      {#if search}
        <SearchInput bind:value={net.query} label="Beiträge durchsuchen" placeholder={phone ? "Beiträge durchsuchen" : "Beiträge, Personen, #Schlagwort"} count={net.query ? posts.length : undefined} />
      {/if}
      {#if phone}
        <Collapse variant="kopf" title="Neuer Beitrag" icon="pen" bind:open={composeOpen}>
          <Composer phone framed={false} />
        </Collapse>
        <Panel title="Schlagwörter" icon="hashtag">
          <div class="flex flex-wrap gap-2">
            {#each social.trends as [tag, count] (tag)}
              <ToggleButton pressed={net.trend === tag} onchange={() => setTrend(tag)} size="lg" aria-label="{tag}, {count} Beiträge">
                {tag.slice(1)} <Counter value={count} tone="leise" />
              </ToggleButton>
            {/each}
          </div>
        </Panel>
      {:else}
        <Composer />
      {/if}

      {#if filtered}
        <div class="flex flex-wrap items-center gap-2" aria-label="Aktive Filter">
          <span class="dr-etikett">Gefiltert:</span>
          {#if net.feed !== 'alle'}<Chip field="Zeigen" label="Folge ich" onremove={() => (net.feed = 'alle')} />{/if}
          {#if net.trend}<Chip field="Schlagwort" label={net.trend} onremove={() => (net.trend = '')} />{/if}
          {#if net.query.trim()}<Chip field="Suche" label={net.query.trim()} onremove={() => (net.query = '')} />{/if}
          <span class="text-dr-marke text-dr-text-2"><Counter value={posts.length} tone="stark" /> Treffer</span>
        </div>
      {/if}

      {#if posts.length}
        <div class="grid gap-3" aria-label="Beiträge">
          {#each posts as post (post.id)}
            <PostCard {post} {phone} {onopenmedia} />
          {/each}
        </div>
      {:else}
        <Panel>
          <EmptyState icon="comments" tone="leise" title="Keine Beiträge gefunden" headingLevel={2}>
            Mit diesen Filtern passt nichts.
            {#snippet action()}<Button icon="eraser" size={phone ? 'lg' : 'md'} onclick={reset}>Filter zurücksetzen</Button>{/snippet}
          </EmptyState>
        </Panel>
      {/if}
    </div>

    <aside class="grid min-w-0 content-start gap-3" aria-label="Vorschläge und Gemerkt">
      <SavedList {phone} onshow={show} />
      <Suggestions {phone} />
    </aside>
  </div>
</div>
