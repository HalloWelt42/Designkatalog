<script>
  // Weiterschauen und Merkliste: Titel als Karten (Weiterschauen mit Fortschritt), leer ein Leerzustand.
  import { Grid, EmptyState, Button, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { list, watching } from '../lib/player.svelte.js';
  import { titles } from '../library.js';
  import VideoCard from '../parts/VideoCard.svelte';

  /** @type {{ kind: 'weiterschauen' | 'merkliste', phone?: boolean }} */
  let { kind, phone = false } = $props();
  const items = $derived(kind === 'weiterschauen' ? watching() : titles.filter((t) => list.ids.includes(t.id)));
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>{kind === 'weiterschauen' ? 'Weiterschauen' : 'Merkliste'}</Heading>
    <Lead><b>{items.length}</b> Titel</Lead>
  </div>
{/if}
{#if items.length}
  <Grid pattern="karten">{#each items as title (title.id)}<VideoCard {title} showProgress={kind === 'weiterschauen'} />{/each}</Grid>
{:else}
  <EmptyState icon={kind === 'weiterschauen' ? 'clock-rotate-left' : 'bookmark'} title={kind === 'weiterschauen' ? 'Nichts angefangen' : 'Merkliste leer'} text={kind === 'weiterschauen' ? 'Was du anschaust, wartet hier auf dich.' : 'Mit Merken legst du Titel für später hierher.'}>
    {#snippet action()}<Button variant="primary" icon="film" href={href()}>Zur Mediathek</Button>{/snippet}
  </EmptyState>
{/if}
