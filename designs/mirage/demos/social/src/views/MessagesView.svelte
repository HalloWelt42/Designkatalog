<script>
  // Nachrichten: ab Tablet Gesprächsliste und Verlauf nebeneinander (feste Höhe, jede Spalte rollt für sich), ohne
  // gewähltes Gespräch ein Hinweis; am Telefon erst die Liste, ein Gespräch dann bildschirmfüllend mit Zurück.
  import { Button, EmptyState } from '@designkatalog/mirage';
  import ThreadList from '../parts/ThreadList.svelte';
  import Conversation from '../parts/Conversation.svelte';
  import { social } from '../lib/social.svelte.js';
  import { route, href } from '../lib/router.svelte.js';
  import { CARD } from '../lib/classes.js';

  const thread = $derived(route.id ? social.thread(route.id) : null);
</script>

<div class="md:grid md:h-[calc(100dvh-3rem)] md:grid-cols-[16rem_minmax(0,1fr)] md:gap-4 xl:grid-cols-[20rem_minmax(0,1fr)]">
  <div class={[CARD, 'md:flex md:min-h-0 md:flex-col', route.id ? 'max-md:hidden' : '']}>
    <h1 class="hidden px-5 pt-5 text-xl font-bold text-gray-800 md:block dark:text-white">Nachrichten</h1>
    <ThreadList activeId={route.id} class="md:flex-1" />
  </div>

  {#if thread}
    {#key thread.id}
      <Conversation
        {thread}
        class="rounded-2xl bg-gray-100 dark:bg-mirage max-md:fixed max-md:inset-0 max-md:z-30 max-md:rounded-none max-md:bg-white max-md:dark:bg-night"
      />
    {/key}
  {:else if route.id}
    <EmptyState icon="comment-slash" title="Gespräch nicht gefunden">
      Dieses Gespräch gibt es nicht mehr.
      {#snippet actions()}
        <Button variant="primary" shape="pill" href={href('nachrichten')}>Zu den Gesprächen</Button>
      {/snippet}
    </EmptyState>
  {:else}
    <div class="hidden md:block">
      <EmptyState icon="envelope-open" title="Wähle ein Gespräch" class="h-full justify-center">
        Links stehen deine Gespräche. Neue beginnst du über "Nachricht" in einem Profil.
      </EmptyState>
    </div>
  {/if}
</div>
