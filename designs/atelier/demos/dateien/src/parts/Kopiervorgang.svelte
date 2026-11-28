<script>
  // atelier/dateien-copy - Kopiervorgang in der Statuszeile (Vorgabe 5.2, B12): Symbol, was wohin kopiert wird, Balken
  // mit Anteil in Chakra Petch und Abbrechen. Der Zeitgeber läuft, solange ein Vorgang läuft, und räumt danach auf;
  // am Ende liegen die Kopien im Ziel und eine Meldung nennt den Ort.
  import { StatusItem, Progress, CloseButton } from '@designkatalog/atelier';
  import { groesseText } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Dateiverwaltung }} */
  let { z } = $props();

  const lauf = $derived(z.lauf);

  $effect(() => {
    if (!lauf) return;
    const takt = setInterval(() => z.schritt(), 120);
    return () => clearInterval(takt);
  });
</script>

{#if lauf}
  <StatusItem class="gap-at-l4" title="{groesseText(lauf.fertig)} von {groesseText(lauf.gesamt)}">
    <span data-el="atelier/dateien-copy" class="inline-flex items-center gap-at-l6">
      <Progress label="Kopieren: {lauf.label}" value={lauf.fertig} max={lauf.gesamt} layout="zeile" tone="akzent" icon="copy" />
      <CloseButton size="xs" label="Kopieren abbrechen" onclick={() => z.abbrechen()} />
    </span>
  </StatusItem>
{/if}
