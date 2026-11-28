<script>
  // Weiterschauen: Tabelle der angefangenen Titel mit Vorschaubild, Art, Stand als Balken, Restzeit in Mono und
  // dem Knopf Fortsetzen; am Telefon als Liste mit Stand und Restzeit. Ohne angefangene Titel ein Leerzustand.
  import { Table, AspectRatio, Badge, Meter, Button, EmptyState } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { layout } from '../lib/layout.svelte.js';
  import UpNext from './UpNext.svelte';
  import { started, positions, duration, progressOf } from '../lib/store.svelte.js';

  const rows = $derived(started().map((t) => ({ ...t, stand: progressOf(t.id), rest: Math.ceil((duration(t.id) - positions[t.id]) / 60) })));
  const columns = [
    { key: 'title', label: 'Titel' },
    { key: 'kind', label: 'Art' },
    { key: 'stand', label: 'Stand', align: 'right' },
    { key: 'rest', label: 'Rest', kind: 'number' },
    { key: 'id', label: 'Aktion', align: 'right' },
  ];
</script>

<div data-el="strukturblick/video-continue" class="min-w-0">
  {#if rows.length && !layout.wide}
    <UpNext items={rows} showProgress />
  {:else if rows.length}
    <Table {columns} {rows} caption="Angefangene Titel">
      {#snippet cell(value, col, row)}
        {#if col.key === 'title'}
          <a href={href('abspielen', row.id)} class="flex min-w-0 items-center gap-2 font-semibold text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">
            <AspectRatio ratio="video" class="w-16 shrink-0">
              {#snippet cover()}<Bild bild={bildFuer(row.id)} alt="" eager />{/snippet}
            </AspectRatio>
            <span class="min-w-0">{value}{#if row.episode}<span class="block text-sb-marke font-normal text-sb-text-3">{row.episode}</span>{/if}</span>
          </a>
        {:else if col.key === 'kind'}
          <Badge tone="second" font="sans">{value}</Badge>
        {:else if col.key === 'stand'}
          <span class="flex items-center justify-end gap-2">
            <Meter value={value} size="xs" class="w-20" />
            <span class="font-sb-mono whitespace-nowrap">{value} %</span>
          </span>
        {:else if col.key === 'rest'}
          {value} min
        {:else}
          <Button size="sm" icon="play" href={href('abspielen', row.id)}>Fortsetzen</Button>
        {/if}
      {/snippet}
    </Table>
  {:else}
    <EmptyState icon="clock-rotate-left" variant="center" title="Nichts angefangen">
      Angefangene Titel erscheinen hier mit ihrem Stand.
      {#snippet actions()}<Button size={layout.size} href={href('alle')} icon="film">Alle Titel</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
