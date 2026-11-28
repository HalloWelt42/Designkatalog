<script>
  // dateiregie/news-story-table - Meldungen als Tabelle (Rechner, Tablet): Uhrzeit in Chakra Petch, Ressort,
  // Vorschaubild mit Titel und Anriss, Lesezeit und Merken; sortierbar nach Zeit, Ressort und Lesezeit.
  // Gelesene Meldungen stehen leise, gemerkte auf dem weichen Akzent.
  import { DataTable, IconButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf } from '../stories.js';
  import { reading, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import SectionBadge from './SectionBadge.svelte';

  /** @type {{ items: import('../stories.js').Story[] }} */
  let { items } = $props();

  const columns = [
    { key: 'time', label: 'Zeit', kind: /** @type {const} */ ('zeit'), width: '5.5rem', sortable: true },
    { key: 'section', label: 'Ressort', width: '8.5rem', sortable: true },
    { key: 'title', label: 'Meldung', kind: /** @type {const} */ ('name') },
    { key: 'minutes', label: 'Lesezeit', kind: /** @type {const} */ ('zahl'), width: 'zahl', sortable: true },
    { key: 'merken', label: 'Merken', width: 'knopf', hideLabel: true },
  ];
  let sort = $state({ key: 'time', dir: /** @type {'asc' | 'desc'} */ ('desc') });
</script>

<div data-el="dateiregie/news-story-table">
  <DataTable {columns} rows={items} bind:sort caption="Meldungen von heute" framed={false} minWidth="dateien" selected={reading.saved} off={reading.read}>
    {#snippet cell(row, column)}
      {#if column.key === 'time'}
        {row.time}
      {:else if column.key === 'section'}
        <SectionBadge section={row.section} link />
      {:else if column.key === 'title'}
        <a href={href({ seite: 'artikel', id: row.id })} class="group grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-3 rounded-dr-r2 text-inherit no-underline dr-fokus">
          <span class="relative block aspect-video overflow-hidden rounded-dr-r1 border border-dr-rand bg-dr-flaeche-2"><Bild bild={imageOf(row)} /></span>
          <span class="grid gap-0.5">
            <span class="font-semibold dr-umbruch group-hover:underline">{row.title}</span>
            <span class="text-dr-marke font-normal text-dr-text-2">{row.teaser}</span>
          </span>
        </a>
      {:else if column.key === 'minutes'}
        <span class="dr-zahl">{row.minutes}</span> min
      {:else if column.key === 'merken'}
        <IconButton
          icon="bookmark"
          variant="quiet"
          size="sm"
          pressed={reading.saved.includes(row.id)}
          label={reading.saved.includes(row.id) ? `"${row.title}" nicht mehr merken` : `"${row.title}" merken`}
          onclick={() => toasts.push(toggleSaved(row.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.')}
        />
      {/if}
    {/snippet}
  </DataTable>
</div>
