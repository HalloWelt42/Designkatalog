<script>
  // dateiregie/blog-post-table - Beiträge als Tabelle (Rechner und Tablet): Vorschaubild und Titel, Schlagworte,
  // Verfasser, Datum und Lesezeit in Chakra Petch, sortierbar über die Köpfe; gemerkte Zeilen liegen auf dem weichen
  // Akzent. Unter der Mindestbreite rollt die Tabelle waagrecht.
  import { DataTable, IconButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { imageOf, authorById } from '../posts.js';
  import { saved, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import TagBadge from './TagBadge.svelte';

  /** @type {{ items: import('../posts.js').Post[] }} */
  let { items } = $props();

  const columns = [
    { key: 'title', label: 'Beitrag', kind: /** @type {const} */ ('name'), sortable: true },
    { key: 'tags', label: 'Schlagworte', width: '26%' },
    { key: 'author', label: 'Verfasser', width: '14%', sortable: true },
    { key: 'date', label: 'Datum', kind: /** @type {const} */ ('zeit'), width: 'zeit', sortable: true },
    { key: 'minutes', label: 'Lesezeit', kind: /** @type {const} */ ('zahl'), width: 'zahl', sortable: true },
    { key: 'merken', label: 'Merken', width: 'knopf', hideLabel: true },
  ];
  const rows = $derived(items.map((p) => ({ ...p, author: authorById(p.author)?.name ?? '' })));
  let sort = $state(null);
</script>

<div data-el="dateiregie/blog-post-table">
  <DataTable {columns} {rows} bind:sort caption="Beiträge des Notizbuchs" framed={false} minWidth="dateien" selected={saved.ids}>
    {#snippet cell(row, column)}
      {#if column.key === 'title'}
        <a href={href({ seite: 'artikel', id: row.id })} class="group grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 rounded-dr-r2 text-dr-text no-underline dr-fokus">
          <span class="relative block aspect-video overflow-hidden rounded-dr-r1 border border-dr-rand bg-dr-flaeche-2"><Bild bild={imageOf(row)} /></span>
          <span class="font-semibold dr-umbruch group-hover:underline">{row.title}</span>
        </a>
      {:else if column.key === 'tags'}
        <span class="flex flex-wrap gap-1">{#each row.tags as t (t)}<TagBadge tag={t} link />{/each}</span>
      {:else if column.key === 'date'}
        {formatDate(row.date)}
      {:else if column.key === 'minutes'}
        <span class="dr-zahl">{row.minutes}</span> min
      {:else if column.key === 'merken'}
        <IconButton
          icon="bookmark"
          variant="quiet"
          size="sm"
          pressed={saved.ids.includes(row.id)}
          label={saved.ids.includes(row.id) ? `"${row.title}" nicht mehr merken` : `"${row.title}" merken`}
          onclick={() => toasts.push(toggleSaved(row.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.')}
        />
      {:else}
        {row[column.key]}
      {/if}
    {/snippet}
  </DataTable>
</div>
