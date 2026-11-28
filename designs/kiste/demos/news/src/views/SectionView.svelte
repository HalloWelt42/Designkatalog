<script>
  // Ressort: Listenleiste und alle Meldungen des Ressorts in der gewählten Ansicht, am Telefon mit Titelblock.
  import { Heading, Lead } from '@designkatalog/kiste';
  import { view } from '../lib/state.svelte.js';
  import { href, navigate } from '../lib/router.svelte.js';
  import { inSection } from '../stories.js';
  import StoryList from '../parts/StoryList.svelte';
  import ListBar from '../parts/ListBar.svelte';

  /** @type {{ section: string, phone?: boolean }} */
  let { section, phone = false } = $props();
  const list = $derived(inSection(section));
</script>

{#if phone}
  <div class="grid gap-1"><Heading level={1}>{section}</Heading><Lead><b>{list.length}</b> Meldungen heute</Lead></div>
{/if}
<ListBar count={list.length} text={list.length === 1 ? 'Meldung' : 'Meldungen'} {phone} />
<StoryList items={list} look={view.look} label={section} onreset={() => navigate(href())} resetLabel="Zur Titelseite" />
