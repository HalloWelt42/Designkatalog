<script>
  // kiste/video-chapters - Kapitel als Zeilen: Name, Startzeit in Mono und Länge; das laufende Kapitel steht als
  // Tintenfläche, ein Druck springt an seinen Anfang und startet die Wiedergabe.
  import { EntryList, EntryRow } from '@designkatalog/kiste';
  import { player, seek } from '../lib/player.svelte.js';
  import { chaptersOf, durationOf, clock } from '../library.js';

  /** @type {{ title: any, variant?: 'kompakt' | 'zeilen' }} */
  let { title, variant = 'kompakt' } = $props();
  const chapters = $derived(chaptersOf(title));
  const current = $derived(Math.max(0, chapters.findLastIndex((c) => c.at <= player.position)));
  const lengthOf = (i) => (chapters[i + 1]?.at ?? durationOf(title)) - chapters[i].at;
</script>

<div data-el="kiste/video-chapters" class="min-w-0">
  <EntryList {variant} label="Kapitel">
    {#each chapters as chapter, i (chapter.at)}
      <EntryRow
        name="{i + 1}. {chapter.title}"
        code={clock(chapter.at)}
        sub="{Math.round(lengthOf(i) / 60)} Min."
        icon={i === current && player.playing ? 'play' : 'film'}
        state={i === current ? 'gewaehlt' : 'normal'}
        chevron={false}
        onclick={() => {
          seek(chapter.at);
          player.playing = true;
        }}
      />
    {/each}
  </EntryList>
</div>
