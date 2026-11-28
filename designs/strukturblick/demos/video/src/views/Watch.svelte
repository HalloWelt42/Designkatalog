<script>
  // Abspielseite: Abspieler, darunter Titel, Angaben und Kurztext, Kapitel; am Telefon und Tablet zusätzlich
  // "Als Nächstes" (am Rechner steht es im Inspektor).
  import { Heading, Badge, ToggleButton, Card, EmptyState, Button, Grid } from '@designkatalog/strukturblick';
  import Player from '../parts/Player.svelte';
  import Chapters from '../parts/Chapters.svelte';
  import UpNext from '../parts/UpNext.svelte';
  import { titleById, formatMinutes, chaptersFor, nextAfter } from '../data.js';
  import { isSaved, toggleSaved } from '../lib/store.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { layout } from '../lib/layout.svelte.js';

  /** @type {{ id: string, inspector?: boolean }} */
  let { id, inspector = false } = $props();
  const item = $derived(titleById(id));
</script>

{#if item}
  {#key item.id}
    <div class="@container flex min-w-0 flex-col gap-4">
      <Player {item} />
      <div class="flex min-w-0 flex-wrap items-start gap-3">
        <div class="flex min-w-0 flex-1 basis-80 flex-col gap-2">
          <Heading level={1} variant="page" class="m-0">{item.title}</Heading>
          <div class="flex flex-wrap items-center gap-2 text-sb-klein text-sb-text-3">
            <Badge tone="second" font="sans">{item.kind}</Badge>
            {#if item.episode}<span>{item.episode}</span>{/if}
            <span class="font-sb-mono">{item.year}</span>
            <span class="font-sb-mono whitespace-nowrap">{formatMinutes(item.minutes)}</span>
          </div>
          <p class="m-0 text-sb-klein text-sb-text-2">{item.text}</p>
        </div>
        <ToggleButton size={layout.size} icon="bookmark" pressed={isSaved(item.id)} onchange={() => toggleSaved(item.id)}>
          {isSaved(item.id) ? 'Gemerkt' : 'Merken'}
        </ToggleButton>
      </div>
      <Grid cols={inspector ? { base: 1 } : { base: 1, '@3xl': 2 }} gap={4}>
        <Card title="Kapitel" icon="list-ol">
          {#snippet aside()}<span class="font-sb-mono text-sb-klein text-sb-text-2">{chaptersFor(item.id).length}</span>{/snippet}
          <Chapters id={item.id} />
        </Card>
        {#if !inspector}
          <Card title="Als Nächstes" icon="forward">
            <UpNext items={nextAfter(item.id)} />
          </Card>
        {/if}
      </Grid>
    </div>
  {/key}
{:else}
  <EmptyState icon="film" variant="center" title="Titel nicht gefunden">
    Zu dieser Kennung gibt es keinen Titel in der Mediathek.
    {#snippet actions()}<Button size={layout.size} href={href('alle')} icon="film">Alle Titel</Button>{/snippet}
  </EmptyState>
{/if}
