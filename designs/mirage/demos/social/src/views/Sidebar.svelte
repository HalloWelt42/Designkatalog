<script>
  // Rechte Spalte ab lg: Suche (außer auf der Suchseite), Trends, Vorschläge, Hinweis zu den Inhalten. Klebt oben.
  import SearchPanel from '../parts/SearchPanel.svelte';
  import TrendsPanel from '../parts/TrendsPanel.svelte';
  import FollowSuggestions from '../parts/FollowSuggestions.svelte';
  import { route } from '../lib/router.svelte.js';
</script>

<div class="sticky top-0 max-h-dvh space-y-4 overflow-y-auto py-6 [scrollbar-width:none]">
  {#if route.view !== 'suche'}
    <SearchPanel />
  {/if}
  <TrendsPanel />
  <FollowSuggestions />
  <p class="px-2 text-xs leading-relaxed text-gray-500 dark:text-zinc-500">Treffpunkt ist eine Beispielseite. Alle Personen und Inhalte sind erfunden.</p>
</div>
