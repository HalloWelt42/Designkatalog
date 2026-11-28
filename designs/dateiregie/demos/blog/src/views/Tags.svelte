<script>
  // Schlagworte: Tabelle aller Schlagworte mit Symbol in der Kategoriefarbe, Anzahl, neuestem Beitrag und Anteil
  // als Balken; ein Klick filtert die Liste. Am Telefon als Einträge mit 44 px.
  import { TitleRow, ListPanel, DataTable, Progress, NavItem } from '@designkatalog/dateiregie';
  import { formatDate } from '@designkatalog/demo-content';
  import { tags, posts, postsWithTag, styleOf } from '../posts.js';
  import { href } from '../lib/router.svelte.js';
  import TagBadge from '../parts/TagBadge.svelte';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();

  const rows = tags.map((t) => {
    const list = postsWithTag(t);
    return { id: t, name: t, count: list.length, latest: list[0]?.title ?? '', date: list[0]?.date ?? '', share: Math.round((list.length / posts.length) * 100) };
  });
  const columns = [
    { key: 'name', label: 'Schlagwort', width: '11rem', sortable: true },
    { key: 'latest', label: 'Neuester Beitrag', kind: /** @type {const} */ ('name') },
    { key: 'date', label: 'Datum', kind: /** @type {const} */ ('zeit'), width: 'zeit', sortable: true },
    { key: 'count', label: 'Beiträge', kind: /** @type {const} */ ('zahl'), width: 'zahl', sortable: true },
    { key: 'share', label: 'Anteil', width: '10rem' },
  ];
  let sort = $state({ key: 'count', dir: /** @type {'asc' | 'desc'} */ ('desc') });
  const TAG_ICON = '[&>i:first-child]:text-(--dr-f)';
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <TitleRow title="Schlagworte" text="{tags.length} Themen, nach denen sich die Beiträge ordnen lassen." />
  <div data-el="dateiregie/blog-tag-list">
    <ListPanel title="{tags.length} Schlagworte" label="Schlagworte">
      {#if layout === 'phone'}
        <nav aria-label="Schlagworte" class="grid gap-0.5 p-2">
          {#each rows as r (r.id)}
            <NavItem size="lg" label={r.name} icon={styleOf(r.name).icon} data-art={styleOf(r.name).art} class={TAG_ICON} count={r.count} href={href({ tag: r.name })} />
          {/each}
        </nav>
      {:else}
        <DataTable {columns} {rows} bind:sort caption="Schlagworte mit Anzahl der Beiträge" framed={false} minWidth="vergleich">
          {#snippet cell(row, column)}
            {#if column.key === 'name'}
              <TagBadge tag={row.name} link />
            {:else if column.key === 'latest'}
              {row.latest}
            {:else if column.key === 'date'}
              {formatDate(row.date)}
            {:else if column.key === 'share'}
              <Progress value={row.share} label="Anteil {row.name}" showValue />
            {:else}
              {row[column.key]}
            {/if}
          {/snippet}
        </DataTable>
      {/if}
    </ListPanel>
  </div>
</div>
