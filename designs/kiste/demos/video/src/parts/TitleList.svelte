<script>
  // kiste/video-title-list - Titel der Mediathek als Zeilenkarten in der Mittelspalte: Standbild als Erscheinungsbild,
  // Art und Länge darunter, angefangene Titel mit dem Zeichen "angefangen", der laufende als Tintenfläche.
  import { EntryList, EntryRow, EmptyState, Button } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { progress } from '../lib/player.svelte.js';
  import { imageOf, formatLength } from '../library.js';

  /** @type {{ items: any[], current?: string, onreset?: () => void }} */
  let { items, current = '', onreset } = $props();
</script>

<div data-el="kiste/video-title-list" class="min-w-0">
  {#if items.length}
    <EntryList variant="zeilen" label="Titel der Mediathek">
      {#each items as title (title.id)}
        <EntryRow
          name={title.title}
          sub="{title.kind} · {formatLength(title.minutes)}"
          state={title.id === current ? 'gewaehlt' : 'normal'}
          mark={progress[title.id] > 0 && progress[title.id] < 100 ? { tone: 'warn', label: `angefangen, ${progress[title.id]} Prozent`, icon: 'clock-rotate-left' } : undefined}
          href={href({ seite: 'ansehen', id: title.id })}
        >
          {#snippet image()}<Bild bild={imageOf(title.id)} eager alt="" />{/snippet}
        </EntryRow>
      {/each}
    </EntryList>
  {:else}
    <EmptyState icon="magnifying-glass" title="Nichts gefunden" text="Kein Titel passt zu dieser Suche." level={3}>
      {#snippet action()}{#if onreset}<Button onclick={onreset}>Suche leeren</Button>{/if}{/snippet}
    </EmptyState>
  {/if}
</div>
