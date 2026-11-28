<script>
  // Kapitel: Liste mit Startzeit in Mono und Dauer; das laufende Kapitel ist gewählt, ein Klick springt dorthin.
  import { ListGroup } from '@designkatalog/strukturblick';
  import { positions, duration, seek } from '../lib/store.svelte.js';
  import { chaptersFor, formatClock, formatMinutes } from '../data.js';

  /** @type {{ id: string }} */
  let { id } = $props();

  const list = $derived(chaptersFor(id));
  const current = $derived(list.findLast((c) => c.at <= positions[id]));
  const items = $derived(
    list.map((c, i) => {
      const end = list[i + 1]?.at ?? duration(id);
      return { id: String(c.at), label: c.title, meta: `${formatClock(c.at)} · ${formatMinutes(Math.round((end - c.at) / 60))}` };
    }),
  );
</script>

<div data-el="strukturblick/video-chapters" class="min-w-0">
  <ListGroup wrap {items} selected={current ? String(current.at) : ''} onselect={(item) => seek(id, Number(item.id))} label="Kapitel">
    {#snippet lead(item)}
      <span class="w-7 shrink-0 font-sb-mono text-sb-marke text-sb-text-3">{String(list.findIndex((c) => String(c.at) === item.id) + 1).padStart(2, '0')}</span>
    {/snippet}
  </ListGroup>
</div>
