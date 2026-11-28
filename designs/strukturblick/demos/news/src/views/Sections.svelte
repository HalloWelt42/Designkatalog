<script>
  // Ressortübersicht (am Telefon ein eigener Reiter): alle Ressorts mit Symbol, Satz und Zahl der Meldungen heute.
  import { Heading, Lead, ListGroup } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { sections, sectionInfoOf, todayIn, inSection } from '../stories.js';

  const items = sections.map((name) => ({ id: name, label: name, icon: sectionInfoOf(name).icon, meta: sectionInfoOf(name).text, href: href({ seite: 'ressort', id: name }), count: inSection(name).length }));
</script>

<div class="flex min-w-0 flex-col gap-4">
  <header class="flex flex-col gap-1">
    <Heading level={1} variant="page" icon="layer-group">Ressorts</Heading>
    <Lead>Sechs Ressorts, von Politik bis Region. Die Zahl nennt alle Meldungen, heute und gestern.</Lead>
  </header>
  <div data-el="strukturblick/news-section-list" class="min-w-0 bg-sb-panel-2 sb-erhaben-flach">
    <ListGroup wrap {items} label="Ressorts">
      {#snippet aside(item)}
        <span class="flex shrink-0 flex-col items-end font-sb-mono text-sb-marke whitespace-nowrap">
          <span class="text-sb-text-1">{item.count}</span>
          <span class="text-sb-text-3">{todayIn(item.id).length} heute</span>
        </span>
      {/snippet}
    </ListGroup>
  </div>
</div>
