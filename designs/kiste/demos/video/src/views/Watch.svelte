<script>
  // Abspielseite: Spieler, darunter die Kapitel; Seitenspalte mit Eigenschaften (Länge, Auflösung, Jahr), Codes und
  // "Als Nächstes". Am Telefon alles untereinander.
  import { Grid, Section, Panel, Properties, CodeStamp, Heading, EntryList, EntryRow } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { player, load, progress } from '../lib/player.svelte.js';
  import { titles, formatLength, chaptersOf, imageOf, subtitles, clock, durationOf } from '../library.js';
  import Player from '../parts/Player.svelte';
  import Chapters from '../parts/Chapters.svelte';

  /** @type {{ title: any, phone?: boolean, upNext?: boolean }} */
  let { title, phone = false, upNext = true } = $props();

  // Titel beim Öffnen in den Spieler laden (die Ansicht wird je Titel neu angelegt)
  load(title.id);
  const facts = $derived([
    { key: 'Länge', value: formatLength(title.minutes) },
    { key: 'Auflösung', value: title.quality },
    { key: 'Jahr', value: String(title.year) },
    { key: 'Art', value: title.episode ? `${title.kind}, ${title.episode}` : title.kind },
    { key: 'Untertitel', value: subtitles },
    { key: 'Gesehen', value: `${progress[title.id] ?? 0} Prozent`, computed: true },
  ]);
  const next = $derived(titles.filter((t) => t.id !== title.id && (t.kind === title.kind || t.progress > 0)).slice(0, 4));
</script>

{#if player.id === title.id}
  <Grid pattern="detail">
    <Player {title} {phone} />
    <Section title="Kapitel" count="{chaptersOf(title).length} Kapitel, {clock(durationOf(title))}">
      <Chapters {title} variant={phone ? 'zeilen' : 'kompakt'} />
    </Section>
    <Section title="Worum es geht">
      <p class="m-0 max-w-[68ch] text-ki-gross text-ki-tinte-weich">{title.text}</p>
    </Section>
    {#snippet side()}
      <Panel title="Eigenschaften"><Properties items={facts} label="Angaben zum Titel" /></Panel>
      <Panel title="Codes">
        <div class="flex flex-wrap items-center gap-3">
          <CodeStamp code={title.code} large label="Code des Titels" />
          <span class="text-ki-klein text-ki-tinte-leise">Code des Titels, zum Wiederfinden in der Suche</span>
        </div>
      </Panel>
      {#if upNext}
      <Panel title="Als Nächstes">
        <EntryList variant="zeilen" label="Als Nächstes">
          {#each next as other (other.id)}
            <EntryRow name={other.title} sub="{other.kind} · {formatLength(other.minutes)}" href={href({ seite: 'ansehen', id: other.id })}>
              {#snippet image()}<Bild bild={imageOf(other.id)} eager alt="" />{/snippet}
            </EntryRow>
          {/each}
        </EntryList>
      </Panel>
      {/if}
    {/snippet}
  </Grid>
{/if}
