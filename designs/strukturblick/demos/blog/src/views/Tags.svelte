<script>
  // Schlagworte: Übersicht als Liste mit Symbol, Zahl der Beiträge in Mono und Balken für den Anteil.
  // Ein Tippen öffnet die gefilterte Artikelliste. Am Telefon ein eigener Reiter.
  import { Heading, Lead, ListGroup, Meter } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { posts, tags, tagIcon, postsWithTag } from '../posts.js';

  const items = tags.map((tag) => ({ id: tag, label: tag, icon: tagIcon(tag), count: postsWithTag(tag).length, href: href({ tag }), meta: postsWithTag(tag)[0]?.title }));
</script>

<div class="flex min-w-0 flex-col gap-4">
  <header class="flex flex-col gap-1">
    <Heading level={1} variant="page" icon="hashtag">Schlagworte</Heading>
    <Lead>Sechs Themen, quer durch alle Beiträge. Daneben steht jeweils der neueste.</Lead>
  </header>
  <div data-el="strukturblick/blog-tag-list" class="min-w-0 bg-sb-panel-2 sb-erhaben-flach">
    <ListGroup wrap {items} label="Schlagworte">
      {#snippet aside(item)}
        <span class="flex items-center gap-3">
          <Meter value={item.count ?? 0} max={posts.length} size="sm" label="{item.count} von {posts.length} Beiträgen" class="hidden w-20 @md/inhalt:block" />
          <span class="font-sb-mono whitespace-nowrap">{item.count}</span>
        </span>
      {/snippet}
    </ListGroup>
  </div>
</div>
