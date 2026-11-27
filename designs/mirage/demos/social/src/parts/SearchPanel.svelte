<script>
  // Seitenteil mirage/social-search-panel - Suche oben in der rechten Spalte: Pillenfeld, darunter sofort passende
  // Personen; Enter oder "Alle Ergebnisse" öffnet die Suchseite mit Personen und Beiträgen.
  import { SearchInput, Button } from '@designkatalog/mirage';
  import PersonRow from './PersonRow.svelte';
  import { social } from '../lib/social.svelte.js';
  import { navigate } from '../lib/router.svelte.js';
  import { CARD } from '../lib/classes.js';

  const people = $derived(social.searchPeople(social.query).slice(0, 3));
  const posts = $derived(social.searchPosts(social.query));
  const active = $derived(social.query.trim().length > 0);
</script>

<div data-el="mirage/social-search-panel" class="space-y-3">
  <SearchInput bind:value={social.query} placeholder="Suchen" label="Treffpunkt durchsuchen" shortcut="k" onsearch={() => navigate('suche')} />
  {#if active}
    <div class={[CARD, 'p-4']} aria-live="polite">
      {#if people.length}
        <ul class="space-y-3">
          {#each people as person (person.id)}
            <li><PersonRow {person} follow={false} /></li>
          {/each}
        </ul>
      {:else}
        <p class="text-sm text-gray-500 dark:text-zinc-500">Keine Person passt zu "{social.query.trim()}".</p>
      {/if}
      <div class="mt-4 border-t border-black/5 pt-3 dark:border-white/10">
        <Button variant="text" size="sm" arrow onclick={() => navigate('suche')}>
          {posts.length === 1 ? '1 Beitrag' : `${posts.length} Beiträge`} und alle Ergebnisse
        </Button>
      </div>
    </div>
  {/if}
</div>
