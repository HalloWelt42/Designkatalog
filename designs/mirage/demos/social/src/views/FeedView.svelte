<script>
  // Startansicht: Kopf mit Auswahl und Trend-Filter, Eingabekasten (ab Tablet; am Telefon schreibt der schwebende
  // Knopf), Beiträge, ältere Beiträge nachladen mit Platzhaltern, Leerzustände je Ursache.
  import { fly } from 'svelte/transition';
  import { Button, EmptyState } from '@designkatalog/mirage';
  import FeedHeader from '../parts/FeedHeader.svelte';
  import Composer from '../parts/Composer.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import ViewSkeleton from '../parts/ViewSkeleton.svelte';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { reducedMotion } from '../lib/theme.svelte.js';
  import { MUTED } from '../lib/classes.js';

  const OLDER_DELAY = 700;
  let loadingOlder = $state(false);
  let timer;

  function loadOlder() {
    loadingOlder = true;
    timer = setTimeout(() => {
      social.loadOlder();
      loadingOlder = false;
    }, OLDER_DELAY);
  }

  $effect(() => () => clearTimeout(timer));
</script>

<div class="space-y-4">
  <FeedHeader />

  <div class="hidden md:block">
    <Composer />
  </div>

  {#if social.feed.length}
    <ul class="space-y-4" aria-label="Beiträge">
      {#each social.feed as post (post.id)}
        <li in:fly={{ y: -12, duration: reducedMotion ? 0 : 260 }}>
          <PostCard {post} />
        </li>
      {/each}
    </ul>

    {#if loadingOlder}
      <ViewSkeleton kind="feed" />
    {:else if social.hasOlder}
      <Button variant="secondary" shape="pill" block icon="clock-rotate-left" onclick={loadOlder}>Ältere Beiträge laden</Button>
    {:else if !social.tag}
      <p class={['py-6 text-center text-sm', MUTED]}>Du bist auf dem neuesten Stand.</p>
    {/if}
  {:else if social.tag}
    <EmptyState icon="hashtag" title="Keine Beiträge zu {social.tag}">
      Zu diesem Trend gibt es in deiner Auswahl gerade nichts zu sehen.
      {#snippet actions()}
        <Button variant="primary" shape="pill" onclick={() => (social.tag = null)}>Filter entfernen</Button>
      {/snippet}
    </EmptyState>
  {:else if social.feedMode === 'following'}
    <EmptyState icon="user-group" title="Noch niemand zum Folgen">
      Unter "Folge ich" stehen nur Beiträge von Leuten, denen du folgst. Such dir ein paar Konten aus.
      {#snippet actions()}
        <Button variant="primary" shape="pill" href={href('suche')}>Leute entdecken</Button>
        <Button variant="secondary" shape="pill" onclick={() => (social.feedMode = 'all')}>Alle Beiträge zeigen</Button>
      {/snippet}
    </EmptyState>
  {:else}
    <EmptyState icon="feather" title="Dein Verlauf ist leer">
      Schreib den ersten Beitrag oder folge ein paar Leuten.
      {#snippet actions()}
        <Button variant="primary" shape="pill" href={href('suche')}>Leute entdecken</Button>
      {/snippet}
    </EmptyState>
  {/if}
</div>
