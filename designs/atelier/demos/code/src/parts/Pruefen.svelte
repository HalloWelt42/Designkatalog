<script>
  // Bereich "Prüfen": die Prüfungen aus tests/messung.test.js mit Ergebnis (bestanden in --at-gut, fehlgeschlagen in
  // --at-gefahr mit Grund), Dauer und Zeitpunkt des letzten Laufs. "Alle prüfen" startet einen Lauf; währenddessen
  // dreht das Symbol (bei weniger Bewegung still) und der Knopf ist gesperrt.
  import { Button, Icon, Counter, Section } from '@designkatalog/atelier';

  /**
   * @type {{ pruefungen: { name: string, ok: boolean | null, grund?: string, dauer?: number }[], laeuft: boolean, zuletzt: string,
   *   onrun: () => void, onopen: () => void }}
   */
  let { pruefungen, laeuft, zuletzt, onrun, onopen } = $props();

  const bestanden = $derived(pruefungen.filter((p) => p.ok === true).length);
  const fehl = $derived(pruefungen.filter((p) => p.ok === false).length);
</script>

<div data-el="atelier/code-pruefen" class="flex min-h-0 flex-1 flex-col gap-at-l6">
  <span class="flex flex-wrap items-center justify-between gap-at-l6">
    <Button variant="primary" icon={laeuft ? 'spinner' : 'play'} loading={laeuft} loadingLabel="Prüft" onclick={onrun}>Alle prüfen</Button>
    <Button size="sm" icon="file-code" onclick={onopen}>Prüfdatei öffnen</Button>
  </span>
  <p class="flex flex-wrap items-center gap-x-at-l8 text-at-status text-at-text-2">
    {#if zuletzt}
      <span class="inline-flex items-center gap-at-l4 text-at-gut"><Icon name="circle-check" /><Counter value={bestanden} /> bestanden</span>
      {#if fehl}<span class="inline-flex items-center gap-at-l4 text-at-gefahr"><Icon name="circle-xmark" /><Counter value={fehl} /> fehlgeschlagen</span>{/if}
      <span class="text-at-text-3">Lauf um <span class="font-at-zahl">{zuletzt}</span></span>
    {:else}
      Noch nicht geprüft
    {/if}
  </p>
  <Section title="messung.test.js" icon="flask">
    <ul class="m-0 list-none border border-at-rand bg-at-feld p-0" aria-label="Prüfungen">
      {#each pruefungen as p (p.name)}
        <li class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-at-l6 border-b border-at-rand px-at-l6 py-at-l3 text-at-status last:border-b-0">
          {#if laeuft || p.ok === null}
            <Icon name="circle" variant="regular" class="text-at-text-3" label="offen" />
          {:else if p.ok}
            <Icon name="circle-check" class="text-at-gut" label="bestanden" />
          {:else}
            <Icon name="circle-xmark" class="text-at-gefahr" label="fehlgeschlagen" />
          {/if}
          <span class="min-w-0">
            <span class="block text-at-text">{p.name}</span>
            {#if p.grund && !laeuft}<span class="block text-at-gefahr">{p.grund}</span>{/if}
          </span>
          <span class="font-at-zahl whitespace-nowrap text-at-text-3">{laeuft || p.dauer === undefined ? '' : `${p.dauer} ms`}</span>
        </li>
      {:else}
        <li class="px-at-l6 py-at-l6 text-at-status text-at-text-3">Keine Prüfungen in der Datei gefunden.</li>
      {/each}
    </ul>
  </Section>
</div>
