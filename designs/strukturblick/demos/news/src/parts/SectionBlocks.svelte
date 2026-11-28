<script>
  // Ressorts auf der Titelseite: je Ressort eine Karte mit Symbol und Zahl, oben die neueste Meldung mit Bild,
  // darunter zwei weitere Schlagzeilen mit Uhrzeit in Mono; Fuß führt ins Ressort. Gleich hoch in einer Reihe,
  // ab 42rem Feldbreite zwei, ab 64rem drei Spalten.
  import { Card, AspectRatio, Counter, Button } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { sections, sectionInfoOf, inSection, imageOf, lead } from '../stories.js';

  const blocks = sections.map((name) => {
    const list = inSection(name).filter((s) => s.id !== lead.id && s.id !== 'n10');
    return { name, top: list[0], more: list.slice(1, 3), count: inSection(name).length };
  });
</script>

<section data-el="strukturblick/news-sections" aria-labelledby="ressorts-titel" class="flex min-w-0 flex-col gap-3">
  <h2 id="ressorts-titel" class="m-0 text-sb-titel font-semibold">Aus den Ressorts</h2>
  <ul class="m-0 grid list-none gap-3 p-0 @2xl/inhalt:grid-cols-2 @5xl/inhalt:grid-cols-3">
    {#each blocks as block (block.name)}
      {@const image = block.top ? imageOf(block.top) : null}
      <li class="min-w-0">
        <Card title={block.name} icon={sectionInfoOf(block.name).icon} as="article">
          {#snippet aside()}<Counter value={block.count} label="Meldungen" />{/snippet}
          {#if block.top}
            <a href={href({ seite: 'artikel', id: block.top.id })} class="flex flex-col gap-2 text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">
              <AspectRatio ratio="video" label="Kein Bild" cover={image ? cover : undefined} />
              {#snippet cover()}<Bild bild={image} />{/snippet}
              <span class="font-semibold">{block.top.title}</span>
            </a>
          {/if}
          <ul class="m-0 mt-2 flex list-none flex-col p-0">
            {#each block.more as story (story.id)}
              <li>
                <a href={href({ seite: 'artikel', id: story.id })} class="grid min-h-11 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-2 py-1.5 text-sb-klein text-sb-text-1 no-underline sb-linie-oben hover:bg-sb-akzent-weich sb-fokus-innen">
                  <span class="font-sb-mono whitespace-nowrap text-sb-text-3">{story.day === 'Heute' ? story.time : 'Gestern'}</span>
                  <span>{story.title}</span>
                </a>
              </li>
            {/each}
          </ul>
          {#snippet footer()}
            <Button href={href({ seite: 'ressort', id: block.name })} size={mode() === 'phone' ? 'lg' : 'sm'} iconRight="arrow-right">Zum Ressort</Button>
          {/snippet}
        </Card>
      </li>
    {/each}
  </ul>
</section>
