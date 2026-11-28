<script>
  // Weiterspielen: zuletzt gespieltes Spiel groß, Bild links (ab Feldbreite 48rem), rechts Titel, Kurztext,
  // Fortschritt, Angaben und die Knöpfe Weiterspielen bzw. Beenden und Spielseite.
  import { AspectRatio, Eyebrow, Heading, Meter, DescriptionList, Button, Badge } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { session, startSession, stopSession } from '../lib/store.svelte.js';
  import { achievementsFor, lastPlayedLabel } from '../data.js';

  /** @type {{ game: any }} */
  let { game } = $props();

  const list = $derived(achievementsFor(game.id));
  const running = $derived(session.gameId === game.id);
</script>

<section data-el="strukturblick/gaming-continue" aria-labelledby="weiter-titel" class="@container min-w-0 bg-sb-panel sb-erhaben">
  <div class="grid @3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
    <AspectRatio ratio="video" class="@3xl:aspect-auto @3xl:min-h-80">
      {#snippet cover()}<Bild bild={bildFuer(game.id)} eager />{/snippet}
    </AspectRatio>
    <div class="flex min-w-0 flex-col gap-3 p-4">
      <Eyebrow icon="clock-rotate-left">Weiterspielen · {lastPlayedLabel(game.daysAgo)}</Eyebrow>
      <div class="flex flex-wrap items-center gap-2">
        <Heading level={2} variant="page" id="weiter-titel" class="m-0">{game.title}</Heading>
        <Badge tone="second" font="sans">{game.genre}</Badge>
        {#if running}<Badge tone="good" font="sans" icon="play">läuft</Badge>{/if}
      </div>
      <p class="m-0 text-sb-klein text-sb-text-2">{game.text}</p>
      <div>
        <div class="mb-1 flex items-center text-sb-marke text-sb-text-3">
          <span>Fortschritt</span><span class="ml-auto font-sb-mono text-sb-text-2">{game.progress} %</span>
        </div>
        <Meter value={game.progress} size="lg" label="Fortschritt {game.title}" />
      </div>
      <DescriptionList
        items={[
          { term: 'Spielzeit', value: `${game.hours} h`, mono: true },
          { term: 'Erfolge', value: `${list.filter((a) => a.done).length} von ${list.length}`, mono: true },
          { term: 'Spieler', value: game.players, mono: true },
        ]}
      />
      <div class="mt-auto flex flex-wrap gap-2 pt-1">
        {#if running}
          <Button size={layout.size} icon="stop" variant="primary" onclick={stopSession}>Beenden</Button>
        {:else}
          <Button size={layout.size} icon="play" variant="primary" onclick={() => startSession(game.id)}>Weiterspielen</Button>
        {/if}
        <Button size={layout.size} icon="circle-info" href={href('spiel', game.id)}>Spielseite</Button>
      </div>
    </div>
  </div>
</section>
