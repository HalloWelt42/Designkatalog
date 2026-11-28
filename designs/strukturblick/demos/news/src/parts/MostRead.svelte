<script>
  // Meistgelesen: die fünf meistgelesenen Meldungen mit Rang in großer Mono-Ziffer, Titel, Ressort und Aufrufen
  // heute in Mono; ein Balken zeigt den Abstand zur ersten.
  import { Card, Meter, Counter } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mostRead } from '../stories.js';

  const top = Math.max(...mostRead.map((m) => m.reads));
</script>

<div data-el="strukturblick/news-most-read" class="min-w-0">
  <Card title="Meistgelesen" icon="fire">
    {#snippet aside()}<span class="text-sb-marke text-sb-text-3">heute</span>{/snippet}
    <ol class="m-0 flex list-none flex-col p-0">
      {#each mostRead as { story, reads }, i (story.id)}
        <li>
          <a href={href({ seite: 'artikel', id: story.id })} class="grid min-h-11 grid-cols-[2rem_minmax(0,1fr)] gap-x-2 py-2 text-sb-text-1 no-underline sb-linie-unten hover:bg-sb-akzent-weich sb-fokus-innen">
            <span class="font-sb-mono text-sb-titel leading-none font-semibold text-sb-text-3">{i + 1}</span>
            <span class="flex min-w-0 flex-col gap-1">
              <span class="text-sb-klein font-semibold">{story.title}</span>
              <span class="flex items-center gap-2 text-sb-marke text-sb-text-3">
                {story.section}
                <Counter value={reads} label="Aufrufe" class="ml-auto" />
              </span>
              <Meter value={reads} max={top} size="xs" label="{reads} Aufrufe" />
            </span>
          </a>
        </li>
      {/each}
    </ol>
  </Card>
</div>
