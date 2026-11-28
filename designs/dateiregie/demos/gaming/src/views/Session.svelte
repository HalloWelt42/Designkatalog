<script>
  // dateiregie/gaming-session - Auswertung der letzten Sitzung (Schritt 3): Titelzeile, Medienzeile mit Spiel und
  // Ergebnis-Schildchen, Aktionsleiste mit Dauer, Erfahrung und neuem Fortschritt sowie Noch eine Runde. Ohne
  // Sitzung ein Leerzustand mit dem Weg zur Bibliothek.
  import { ActionBar, AspectRatio, Badge, Button, EmptyState, MediaObject, Panel, TitleRow } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { formatClock, gameById } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { last, session, startSession } from '../lib/store.svelte.js';

  const result = $derived(last.value);
  const game = $derived(result ? gameById(result.gameId) : undefined);
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
</script>

<div data-el="dateiregie/gaming-session" class="grid min-w-0 gap-4">
  <TitleRow title="Auswertung" text="Was die letzte Sitzung gebracht hat." />
  {#if result && game}
    <Panel title="Letzte Sitzung" icon="flag-checkered">
      <MediaObject title={game.title} text="{game.genre} · {game.hours} h insgesamt">
        {#snippet media()}
          <AspectRatio ratio="video" class="w-28" cover={coverImage} />
        {/snippet}
        {#snippet aside()}<Badge tone="gut" icon="circle-check">Beendet</Badge>{/snippet}
      </MediaObject>
    </Panel>
    <ActionBar
      layout={layout.bar}
      stats={[
        { label: 'Dauer', value: formatClock(result.seconds) },
        { label: 'Erfahrung', value: `+${result.xp}`, tone: 'gut' },
        { label: 'Fortschritt', value: `${result.progress} %`, tone: 'akzent' },
      ]}
      note={session.gameId ? 'Eine neue Runde geht, sobald die laufende Sitzung beendet ist.' : undefined}
    >
      {#snippet actions()}
        <Button {size} icon="arrow-right" href={hrefFor('spiel', game.id)}>Zum Spiel</Button>
        <Button {size} variant="primary" icon="rotate-right" disabled={!!session.gameId} onclick={() => startSession(game.id)}>Noch eine Runde</Button>
      {/snippet}
    </ActionBar>
  {:else}
    <Panel>
      <EmptyState icon="flag-checkered" tone="leise" title="Noch keine Sitzung beendet">
        Starte ein Spiel und beende die Sitzung; hier steht danach, was sie gebracht hat.
        {#snippet action()}<Button {size} variant="primary" icon="table-cells-large" href={hrefFor('bibliothek')}>Spiel wählen</Button>{/snippet}
      </EmptyState>
    </Panel>
  {/if}
</div>

{#snippet coverImage()}<Bild bild={game ? bildFuer(game.id) : null} alt="" />{/snippet}
