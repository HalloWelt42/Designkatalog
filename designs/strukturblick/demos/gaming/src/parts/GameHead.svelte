<script>
  // Spielkopf: Titelbild groß in der Mulde, daneben (ab Feldbreite 48rem) Genre, Titel, Kurztext, Schlagwörter und
  // die Knöpfe Spielen bzw. Beenden, Merken und Verweis kopieren; darunter die Kennzahlen des Spiels.
  import { AspectRatio, Eyebrow, Heading, Badge, Button, ToggleButton, IconButton, StatTile, Grid } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { session, startSession, stopSession, isSaved, toggleSaved, notify } from '../lib/store.svelte.js';
  import { achievementsFor, formatRating, lastPlayedLabel } from '../data.js';

  /** @type {{ game: any }} */
  let { game } = $props();

  const running = $derived(session.gameId === game.id);
  const list = $derived(achievementsFor(game.id));

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      notify('Verweis kopiert', 'success');
    } catch {
      notify('Kopieren nicht erlaubt, Verweis steht in der Adresszeile', 'info');
    }
  }
</script>

<section data-el="strukturblick/gaming-game-head" aria-labelledby="spiel-titel" class="@container flex min-w-0 flex-col gap-3">
  <div class="grid bg-sb-panel sb-erhaben @3xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
    <AspectRatio ratio="video">
      {#snippet cover()}<Bild bild={bildFuer(game.id)} eager />{/snippet}
    </AspectRatio>
    <div class="flex min-w-0 flex-col gap-3 p-4">
      <Eyebrow icon="gamepad">{game.genre} · zuletzt {lastPlayedLabel(game.daysAgo)}</Eyebrow>
      <Heading level={1} variant="page" id="spiel-titel" class="m-0">{game.title}</Heading>
      <p class="m-0 text-sb-klein text-sb-text-2">{game.text}</p>
      <div class="flex flex-wrap gap-1.5">
        {#each game.tags as tag (tag)}<Badge tone="second" font="sans">{tag}</Badge>{/each}
        {#if running}<Badge tone="good" font="sans" icon="play">läuft</Badge>{/if}
      </div>
      <div class="mt-auto flex flex-wrap items-center gap-2 pt-1">
        {#if running}
          <Button size={layout.size} icon="stop" variant="primary" onclick={stopSession}>Beenden</Button>
        {:else}
          <Button size={layout.size} icon="play" variant="primary" onclick={() => startSession(game.id)}>Spielen</Button>
        {/if}
        <ToggleButton size={layout.size} icon="bookmark" pressed={isSaved(game.id)} onchange={() => toggleSaved(game.id)}>
          {isSaved(game.id) ? 'Gemerkt' : 'Merken'}
        </ToggleButton>
        <IconButton size={layout.size} icon="link" label="Verweis kopieren" onclick={copyLink} />
      </div>
    </div>
  </div>
  <Grid cols={{ base: 2, '@2xl': 4 }}>
    <StatTile value={game.hours} unit="h" label="Spielzeit" />
    <StatTile value={game.progress} unit="%" label="Fortschritt" tone={game.progress === 100 ? 'good' : undefined} />
    <StatTile value={formatRating(game.rating)} unit="von 5" label="Bewertung" />
    <StatTile value={`${list.filter((a) => a.done).length}`} unit="von {list.length}" label="Erfolge" />
  </Grid>
</section>
