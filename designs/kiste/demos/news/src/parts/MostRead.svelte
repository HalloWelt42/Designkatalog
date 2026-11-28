<script>
  // kiste/news-most-read - Meistgelesen: nummerierte Verweise (Zahl in Mono Messing), Ressort und Zeit darunter leise.
  import { Panel } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { mostRead } from '../stories.js';
</script>

<div data-el="kiste/news-most-read" class="min-w-0">
  <Panel title="Meistgelesen">
    <ol class="m-0 grid list-none p-0">
      {#each mostRead as story, i (story.id)}
        <li class="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 border-b border-dashed border-ki-papier-linie py-2 last:border-b-0">
          <span class="ki-zahl pt-0.5 font-ki-code font-semibold text-ki-messing-schrift">{String(i + 1).padStart(2, '0')}</span>
          <a href={href({ seite: 'artikel', id: story.id })} class="ki-fokus grid min-h-11 content-center gap-0.5 rounded-ki-1 text-ki-tinte no-underline hover:underline">
            <span class="font-medium leading-snug ki-umbruch">{story.title}</span>
            <small class="text-ki-klein text-ki-tinte-leise">{story.section} · {story.time}</small>
          </a>
        </li>
      {/each}
    </ol>
  </Panel>
</div>
