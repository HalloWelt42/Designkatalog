<script>
  // Nachrichten: am Rechner stehen die Unterhaltungen in der Mittelspalte der Hülle, hier nur das offene Gespräch.
  // Am Tablet zwei Spalten (Liste und Gespräch), am Telefon erst die Liste, nach der Wahl das Gespräch mit Zurück im Kopf.
  import { Grid, Heading, Lead, SearchInput, EmptyState } from '@designkatalog/kiste';
  import { net, unreadMessages } from '../lib/social.svelte.js';
  import ThreadList from '../parts/ThreadList.svelte';
  import Conversation from '../parts/Conversation.svelte';

  /** @type {{ id: string, form: 'handy' | 'tablet' | 'rechner' }} */
  let { id, form } = $props();
</script>

{#snippet list()}
  <div class="grid content-start gap-3">
    <SearchInput bind:value={net.threadQuery} label="Gespräche durchsuchen" placeholder="Name oder Nachricht" />
    <ThreadList current={id} />
  </div>
{/snippet}

{#if form === 'handy'}
  {#if id}
    {#key id}<Conversation {id} />{/key}
  {:else}
    <div class="grid gap-1">
      <Heading level={1}>Nachrichten</Heading>
      <Lead><b>{net.threads.length}</b> Unterhaltungen, <b>{unreadMessages()}</b> ungelesen</Lead>
    </div>
    {@render list()}
  {/if}
{:else if form === 'tablet'}
  <Grid cols={{ base: 1, '@2xl': 2 }} gap={6}>
    {@render list()}
    {#if id}{#key id}<Conversation {id} />{/key}{:else}<EmptyState icon="comments" title="Kein Gespräch gewählt" text="Wähle eine Unterhaltung aus der Liste." />{/if}
  </Grid>
{:else if id}
  {#key id}<Conversation {id} />{/key}
{:else}
  <EmptyState icon="comments" title="Kein Gespräch gewählt" text="Wähle links in der Mittelspalte eine Unterhaltung." />
{/if}
