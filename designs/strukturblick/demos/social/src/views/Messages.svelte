<script>
  // Nachrichten: Gesprächsliste und Verlauf. In einem breiten Feld nebeneinander, sonst nacheinander (Liste, dann
  // das gewählte Gespräch mit Zurück). Ohne gewähltes Gespräch zeigt das breite Feld einen Hinweis.
  import { untrack } from 'svelte';
  import { EmptyState } from '@designkatalog/strukturblick';
  import ThreadList from '../parts/ThreadList.svelte';
  import Conversation from '../parts/Conversation.svelte';
  import { openThread } from '../lib/social.svelte.js';

  /** @type {{ id: string, split: boolean }} */
  let { id, split } = $props();

  // Gespräch öffnen markiert es als gelesen; nur die Kennung löst das aus, nicht die Liste selbst
  $effect(() => {
    const current = id;
    if (current) untrack(() => openThread(current));
  });
</script>

{#if split}
  <div class="grid h-full min-h-0 grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
    <div class="min-h-0 overflow-y-auto bg-sb-panel sb-linie-rechts"><ThreadList selected={id} /></div>
    <div class="flex min-h-0 flex-col bg-sb-panel">
      {#if id}
        {#key id}<Conversation {id} />{/key}
      {:else}
        <EmptyState variant="center" icon="comments" title="Kein Gespräch gewählt">Wähle links ein Gespräch.</EmptyState>
      {/if}
    </div>
  </div>
{:else if id}
  <div class="flex min-h-0 flex-1 flex-col bg-sb-panel sb-erhaben">
    {#key id}<Conversation {id} />{/key}
  </div>
{:else}
  <div class="bg-sb-panel sb-erhaben"><ThreadList /></div>
{/if}
