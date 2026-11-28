<script>
  // kiste/music-queue - Fläche "Als Nächstes": die Warteschlange als Eintragszeilen (kompakt am Rechner, als Karten am
  // Telefon) mit Titelbild, Titel, Künstler und Dauer; Tippen springt zum Titel, das Kreuz nimmt ihn heraus. Im Fuß
  // die Zahl und Leeren. Leer zeigt der Leerzustand mit dem Weg zur Sammlung.
  import { Button, EmptyState, EntryList, EntryRow, IconButton, Panel, Section } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime } from '@designkatalog/demo-content';
  import { coverOf, formatLong, totalSecs, trackOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  /** @type {{ compact?: boolean, framed?: boolean, class?: string }} */
  let { compact = true, framed = true, class: className = '' } = $props();

  const items = $derived(player.queue.map((entry) => ({ entry, track: trackOf(entry) })));
</script>

{#snippet list()}
  {#if items.length}
    <EntryList variant={compact ? 'kompakt' : 'zeilen'} label="Warteschlange">
      {#each items as { entry, track } (entry.uid)}
        <EntryRow name={track.title} sub="{track.album.artist} · {formatTime(track.secs)}" onclick={() => player.jumpTo(entry.uid)}>
          {#snippet image()}<Bild bild={coverOf(track.album.id)} alt="" eager />{/snippet}
          {#snippet actions()}
            <IconButton variant="bare" size="sm" icon="xmark" label="{track.title} aus der Warteschlange nehmen" onclick={() => player.remove(entry.uid)} />
          {/snippet}
        </EntryRow>
      {/each}
    </EntryList>
  {:else}
    <EmptyState icon="list-ol" title="Nichts mehr geplant" text="Stelle Titel aus der Sammlung an." level={3}>
      {#snippet action()}<Button href={hrefFor('sammlung')} icon="record-vinyl">Zur Sammlung</Button>{/snippet}
    </EmptyState>
  {/if}
{/snippet}

{#snippet foot()}
  <span class="text-ki-klein text-ki-tinte-leise"><b class="font-semibold text-ki-tinte-weich">{items.length}</b> Titel · {formatLong(totalSecs(items.map((i) => i.track)))}</span>
  <Button size="sm" variant="quiet" icon="trash-can" disabled={!items.length} reason={items.length ? undefined : 'Die Warteschlange ist leer'} onclick={() => player.clearQueue()}>Leeren</Button>
{/snippet}

<div data-el="kiste/music-queue" class={['min-w-0', className]}>
  {#if framed}
    <Panel title="Als Nächstes" footer={items.length ? foot : undefined}>{@render list()}</Panel>
  {:else}
    <Section title="Als Nächstes" count="{items.length} Titel" level={3}>
      {@render list()}
      {#if items.length}<div class="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-ki-papier-linie pt-3">{@render foot()}</div>{/if}
    </Section>
  {/if}
</div>
