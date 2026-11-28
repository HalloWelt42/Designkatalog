<script>
  // Änderungen dieser Sitzung: neueste oben, je Zeile Einstellung, Bereich und alter und neuer Wert, rechts
  // Zurücknehmen. Ohne Änderung ein leiser Satz. "Alle zurücknehmen" steht im Fuß der Tafel.
  import { EmptyState, IconButton, MediaObject } from '@designkatalog/atelier';
  import { META, einstellungen as e } from '../lib/einstellungen.svelte.js';
  import { BEREICHE } from '../data.js';

  const icon = (/** @type {string} */ bereich) => BEREICHE.find((b) => b.value === bereich)?.icon ?? 'gear';
  const liste = $derived([...e.aenderungen].reverse());
</script>

<div data-el="atelier/einstellungen-aenderungen" class="grid gap-at-l2">
  {#each liste as a (a.id)}
    {@const m = META[a.key]}
    <MediaObject title={m.label} sub="{m.zeige(a.alt)} → {m.zeige(a.neu)}" size="klein" icon={icon(m.bereich)}>
      {#snippet aside()}
        <IconButton label="{m.label} zurücknehmen" icon="rotate-left" onclick={() => e.zuruecknehmen(a.id)} />
      {/snippet}
    </MediaObject>
  {:else}
    <EmptyState compact text="Noch nichts geändert. Jede Änderung wirkt sofort und lässt sich hier zurücknehmen." />
  {/each}
</div>
