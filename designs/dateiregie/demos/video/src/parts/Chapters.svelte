<script>
  // dateiregie/video-chapters - Kapitel als wählbare Liste mit Anfang in Chakra Petch und Leuchte (gesehen, läuft,
  // offen); ein Klick springt an den Anfang. Steht in der Arbeitsfläche, wenn keine Seitenleiste die Kapitel zeigt.
  import { Panel, ListGroup } from '@designkatalog/dateiregie';
  import { chaptersOf, clock } from '../library.js';
  import { positionOf, seek, player } from '../lib/state.svelte.js';

  /** @type {{ title: import('../library.js').Title }} */
  let { title } = $props();
  const chapters = $derived(chaptersOf(title));
  const pos = $derived(positionOf(title.id));
  const active = $derived(chapters.findLastIndex((c) => c.at <= pos));
  const items = $derived(
    chapters.map((c, i) => ({
      id: String(c.at),
      title: `${i + 1}. ${c.title}`,
      led: { tone: /** @type {const} */ (i < active ? 'gut' : i === active ? 'info' : 'aus'), text: `ab ${clock(c.at)}${i < active ? ', gesehen' : i === active ? (player.playing ? ', läuft' : ', angehalten') : ''}` },
    })),
  );
</script>

<Panel title="Kapitel" icon="list-ol">
  <div data-el="dateiregie/video-chapters">
    <ListGroup label="Kapitel" {items} value={String(chapters[active]?.at ?? 0)} onselect={(id) => seek(Number(id))} />
  </div>
</Panel>
