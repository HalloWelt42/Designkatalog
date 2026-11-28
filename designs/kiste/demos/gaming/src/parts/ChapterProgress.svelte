<script>
  // kiste/gaming-progress - Fläche "Fortschritt": Satz "Kapitel 6 von 9" (das laufende Kapitel) über dem Balken,
  // darunter Anteil und Datum; "Kapitel abschließen" rückt ein Kapitel weiter (Meldung mit Rückgängig), am Ende
  // gesperrt mit sichtbarem Grund. Durchgespielt färbt den Balken Moos.
  import { Button, Panel, Progress } from '@designkatalog/kiste';
  import { shelf } from '../lib/store.svelte.js';

  /** @type {{ game: import('../data.js').Game, class?: string }} */
  let { game, class: className = '' } = $props();

  const done = $derived(game.chapter >= game.chapters);
</script>

<div data-el="kiste/gaming-progress" class={['min-w-0', className]}>
  <Panel title="Fortschritt">
    <Progress
      value={game.progress}
      tone={done ? 'gut' : 'tinte'}
      label={done ? `Durchgespielt, alle ${game.chapters} Kapitel` : `Kapitel ${game.chapter + 1} von ${game.chapters}`}
      detail="{game.progress} % geschafft · im Regal seit {game.since}"
    />
    {#snippet footer()}
      <span class="text-ki-klein text-ki-tinte-leise">{game.chapters - game.chapter} Kapitel offen</span>
      <Button size="sm" icon="flag-checkered" disabled={done} reason={done ? 'Alle Kapitel sind abgeschlossen' : undefined} onclick={() => shelf.nextChapter(game.id)}>
        Kapitel abschließen
      </Button>
    {/snippet}
  </Panel>
</div>
