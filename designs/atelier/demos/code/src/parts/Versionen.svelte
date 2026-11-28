<script>
  // Bereich "Versionen": geänderte Dateien seit dem letzten gesicherten Stand mit Zeilen hinzu und weg, Zurücksetzen
  // je Datei (mit Rückfrage beim Aufrufer), Beschreibung und "Stand sichern"; darunter der Verlauf der Stände.
  // Ungespeicherte Dateien zählen erst nach dem Speichern.
  import { Button, IconButton, Textarea, FileKind, Counter, Icon, Section } from '@designkatalog/atelier';

  /**
   * @type {{ geaendert: { pfad: string, hinzu: number, weg: number }[], offen: number, staende: { kennung: string, text: string, zeit: string, dateien: number }[],
   *   beschreibung: string, onopen: (pfad: string) => void, onreset: (pfad: string) => void, onsave: () => void, oncommit: () => void }}
   */
  let { geaendert, offen, staende, beschreibung = $bindable(''), onopen, onreset, onsave, oncommit } = $props();

  const grund = $derived(!geaendert.length ? 'Keine gespeicherten Änderungen' : !beschreibung.trim() ? 'Erst beschreiben, was sich geändert hat' : '');
</script>

<div data-el="atelier/code-versionen" class="flex min-h-0 flex-1 flex-col gap-at-l6">
  <Section title="Änderungen" icon="code-branch">
    {#snippet aside()}<span class="text-at-status text-at-text-3">Zweig <span class="font-at-zahl text-at-text-2">haupt</span></span>{/snippet}
    {#if geaendert.length}
      <ul class="m-0 list-none border border-at-rand bg-at-feld p-0" aria-label="Geänderte Dateien">
        {#each geaendert as g (g.pfad)}
          <li class="group flex items-center hover:bg-at-hover">
            <button type="button" class="at-fokus flex min-w-0 flex-1 cursor-pointer items-center gap-at-l6 border-0 bg-transparent px-at-l6 py-at-l3 text-left text-at-status text-at-text" onclick={() => onopen(g.pfad)} title="{g.pfad} öffnen">
              <FileKind name={g.pfad} iconOnly />
              <span class="min-w-0 truncate">{g.pfad}</span>
              <span class="ml-auto flex-none font-at-zahl whitespace-nowrap"><span class="text-at-gut">+{g.hinzu}</span> <span class="text-at-gefahr">-{g.weg}</span></span>
            </button>
            <IconButton size="xs" label="{g.pfad} auf den letzten Stand zurücksetzen" icon="rotate-left" class="flex-none" onclick={() => onreset(g.pfad)} />
          </li>
        {/each}
      </ul>
    {:else}
      <p class="text-at-status text-at-text-3">Keine gespeicherten Änderungen seit dem letzten Stand.</p>
    {/if}
    {#if offen}
      <div class="flex flex-col items-start gap-at-l4">
        <p class="text-at-status text-at-text-2">
          <span class="mr-at-l4 inline-block size-at-punkt rounded-full bg-at-akzent align-middle" aria-hidden="true"></span><Counter value={offen} tone="stark" />
          {offen === 1 ? 'Datei ist' : 'Dateien sind'} nicht gespeichert und {offen === 1 ? 'zählt' : 'zählen'} erst danach.
        </p>
        <Button size="sm" icon="floppy-disk" iconVariant="regular" onclick={onsave}>Alle speichern</Button>
      </div>
    {/if}
  </Section>
  <Section title="Stand sichern" icon="circle-check" iconVariant="regular" line>
    <Textarea bind:value={beschreibung} rows={2} label="Beschreibung des Stands" placeholder="Was hat sich geändert?" />
    <span class="flex justify-end">
      <Button variant="primary" icon="check" disabled={!!grund} reason={grund} onclick={oncommit}>Stand sichern</Button>
    </span>
  </Section>
  <Section title="Verlauf" icon="clock-rotate-left" line>
    <ol class="m-0 flex list-none flex-col p-0" aria-label="Gesicherte Stände">
      {#each staende as s (s.kennung)}
        <li class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-at-l6 border-b border-at-rand py-at-l3 text-at-status last:border-b-0">
          <Icon name="circle-dot" variant="regular" class="mt-[2px] text-at-text-3" />
          <span class="min-w-0">
            <span class="block text-at-text">{s.text}</span>
            <span class="flex flex-wrap gap-x-at-l8 text-at-text-3"><span class="font-at-zahl">{s.kennung}</span><span class="font-at-zahl">{s.zeit}</span><span>{s.dateien} {s.dateien === 1 ? 'Datei' : 'Dateien'}</span></span>
          </span>
        </li>
      {/each}
    </ol>
  </Section>
</div>
