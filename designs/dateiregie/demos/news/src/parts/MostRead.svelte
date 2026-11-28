<script>
  // dateiregie/news-most-read - Meistgelesen: nummerierte Zeilen mit Rang in Chakra Petch, Titel als Verweis,
  // Ressort mit Symbol und Aufrufen von heute mit Tausenderpunkt.
  import { Panel, Icon, ART_TEXT, STRETCHED_SURFACE, StretchedLink, Counter } from '@designkatalog/dateiregie';
  import { mostRead, sectionInfoOf } from '../stories.js';
  import { href } from '../lib/router.svelte.js';
</script>

<Panel title="Meistgelesen heute" icon="chart-simple">
  <ol data-el="dateiregie/news-most-read" class="m-0 grid list-none p-0">
    {#each mostRead as { story, reads }, i (story.id)}
      {@const info = sectionInfoOf(story.section)}
      <li class={['grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 rounded-dr-r2 border-t border-dr-rand px-1 py-2 first:border-t-0 hover:bg-dr-bereich', STRETCHED_SURFACE]}>
        <span class="dr-zahl text-dr-titel leading-none font-semibold text-dr-akzent">{i + 1}</span>
        <span class="grid min-w-0 gap-0.5">
          <StretchedLink href={href({ seite: 'artikel', id: story.id })} class="text-dr-klein font-semibold dr-umbruch">{story.title}</StretchedLink>
          <span class="flex flex-wrap items-center gap-x-2 text-dr-marke text-dr-text-2">
            <span class="flex items-center gap-1.5"><span data-art={info.art} class={ART_TEXT}><Icon name={info.icon} /></span>{story.section}</span>
            <span class="whitespace-nowrap"><Counter value={reads} /> Aufrufe</span>
          </span>
        </span>
      </li>
    {/each}
  </ol>
</Panel>
