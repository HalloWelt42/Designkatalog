<script>
  // kiste/news-list-bar - Listenleiste: Zahl der gezeigten Meldungen (Tabellenziffern) links, rechts die Wahl der
  // Ansicht Karten, Liste, Kompakt als Wahlreihe mit Symbolen; die Wahl gilt für alle Listen der Ausgabe.
  import { Segmented } from '@designkatalog/kiste';
  import { view } from '../lib/state.svelte.js';
  import { LOOKS } from '../stories.js';

  /** @type {{ count: number, text?: string, phone?: boolean }} */
  let { count, text = 'Meldungen', phone = false } = $props();
</script>

<div data-el="kiste/news-list-bar" class="flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-ki-papier-linie pb-3">
  <p class="m-0 text-ki-klein text-ki-tinte-leise"><b class="ki-zahl font-semibold text-ki-tinte-weich">{count}</b> {text}</p>
  <Segmented options={LOOKS} bind:value={view.look} label="Ansicht der Liste" iconOnly={phone} />
</div>
