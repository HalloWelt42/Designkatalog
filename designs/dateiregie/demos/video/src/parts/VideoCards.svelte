<script>
  // dateiregie/video-cards - Titel als gleich hohe Karten: Standbild im Verhältnis 16 zu 9, Art, Titel als Verweis
  // über die ganze Karte, Länge und Jahr (am Telefon zwei Spalten, bei großer Schrift eine), angefangene Titel mit Fortschritt, unten Merken.
  import { Grid, Card, IconButton, Progress, Badge } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf } from '../library.js';
  import { list, toggleSaved, toasts, progressOf, player } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import KindBadge from './KindBadge.svelte';

  /** @type {{ items: import('../library.js').Title[], phone?: boolean, eager?: number, min?: 12 | 16 }} */
  let { items, phone = false, eager = 0, min = 12 } = $props();
</script>

<div data-el="dateiregie/video-cards">
  <Grid cols={phone ? { base: 1, '@xs': 2 } : undefined} min={phone ? undefined : min} gap={phone ? 2 : 3}>
    {#each items as t, i (t.id)}
      {@const isSaved = list.saved.includes(t.id)}
      {@const done = progressOf(t.id)}
      <Card title={t.title} href={href({ seite: 'ansehen', id: t.id })} headingLevel={3}>
        {#snippet cover()}<Bild bild={imageOf(t)} eager={i < eager} />{/snippet}
        {#snippet badge()}
          <KindBadge kind={t.kind} />
          {#if player.id === t.id && player.playing}<Badge tone="info" icon="play">Läuft</Badge>{/if}
        {/snippet}
        {#if done > 0}<Progress value={done} label="Gesehen von {t.title}" class="mt-1" />{/if}
        {#snippet meta()}
          <span class="whitespace-nowrap"><span class="dr-zahl">{t.minutes}</span> min</span><span aria-hidden="true">·</span>
          <span class="dr-zahl">{t.year}</span>
          {#if t.episode}<span aria-hidden="true">·</span><span>{t.episode}</span>{/if}
        {/snippet}
        {#snippet footer()}
          <IconButton
            icon="bookmark"
            variant="quiet"
            size={phone ? 'lg' : 'sm'}
            class="ml-auto"
            pressed={isSaved}
            label={isSaved ? `"${t.title}" von der Merkliste nehmen` : `"${t.title}" merken`}
            onclick={() => toasts.push(toggleSaved(t.id) ? 'Auf die Merkliste gesetzt.' : 'Von der Merkliste genommen.')}
          />
        {/snippet}
      </Card>
    {/each}
  </Grid>
</div>
