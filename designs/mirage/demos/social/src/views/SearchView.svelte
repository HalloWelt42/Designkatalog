<script>
  // Entdecken und Suche: Suchfeld, ohne Begriff Vorschläge zum Suchen, Trends und Personen (ab lg stehen Trends und
  // Personen in der rechten Spalte); mit Begriff Personen und Beiträge als Treffer, sonst ein Leerzustand.
  import { Button, EmptyState, SearchInput } from '@designkatalog/mirage';
  import PersonRow from '../parts/PersonRow.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import TrendsPanel from '../parts/TrendsPanel.svelte';
  import FollowSuggestions from '../parts/FollowSuggestions.svelte';
  import { social } from '../lib/social.svelte.js';
  import { searchExamples } from '../data.js';
  import { plural } from '../lib/format.js';
  import { CARD, EYEBROW } from '../lib/classes.js';

  const q = $derived(social.query.trim());
  const people = $derived(social.searchPeople(q));
  const posts = $derived(social.searchPosts(q));
</script>

<div class="space-y-5">
  <h1 class="hidden text-2xl font-bold text-gray-800 md:block dark:text-white">Entdecken</h1>
  <SearchInput bind:value={social.query} placeholder="Personen und Beiträge suchen" label="Treffpunkt durchsuchen" class="[&_input]:h-12" />

  {#if !q}
    <div>
      <h2 class={EYEBROW}>Oft gesucht</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        {#each searchExamples as example (example)}
          <Button variant="soft" size="sm" shape="pill" icon="magnifying-glass" class="max-md:min-h-11" onclick={() => (social.query = example)}>{example}</Button>
        {/each}
      </div>
    </div>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
      <TrendsPanel />
      <FollowSuggestions />
    </div>
    <div class="hidden lg:block">
      <EmptyState icon="magnifying-glass" title="Personen und Beiträge finden">
        Suche nach Namen, Rollen, Orten oder Wörtern aus Beiträgen. Trends und Vorschläge stehen rechts.
      </EmptyState>
    </div>
  {:else if people.length || posts.length}
    <p class="text-sm text-gray-500 dark:text-zinc-500" aria-live="polite">
      {plural(people.length, 'Person', 'Personen')} und {plural(posts.length, 'Beitrag', 'Beiträge')} zu "{q}"
    </p>
    {#if people.length}
      <section aria-label="Personen" class={[CARD, 'p-5']}>
        <h2 class={EYEBROW}>Personen</h2>
        <ul class="mt-4 space-y-4">
          {#each people as person (person.id)}
            <li><PersonRow {person} detail="city" /></li>
          {/each}
        </ul>
      </section>
    {/if}
    {#if posts.length}
      <section aria-label="Beiträge" class="space-y-4">
        <h2 class={EYEBROW}>Beiträge</h2>
        <ul class="space-y-4">
          {#each posts as post (post.id)}
            <li><PostCard {post} /></li>
          {/each}
        </ul>
      </section>
    {/if}
  {:else}
    <EmptyState icon="magnifying-glass" title="Nichts gefunden">
      Zu "{q}" gibt es keine Person und keinen Beitrag. Versuch ein anderes Wort.
      {#snippet actions()}
        <Button variant="primary" shape="pill" onclick={() => (social.query = '')}>Suche leeren</Button>
      {/snippet}
    </EmptyState>
  {/if}
</div>
