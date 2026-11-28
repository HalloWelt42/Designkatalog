<script>
  // kiste/mission-log - Protokoll wie das Protokoll des Scanners (.h-scanner-protokoll): Nachtfläche mit dem Protokoll
  // der Bibliothek (Log, LogRow): je Meldung eine Zeile mit Symbol der Stufe (gut Moos, Warnung Messing, Gefahr
  // Ochsenblut, Info leise), Text und Missionszeit in Mono; das Jüngste oben, gestrichelte Linien dazwischen, neue
  // Meldungen werden höflich angesagt. Die Stufe steht für Vorleser als Wort dabei.
  import { Surface, Link, Log, LogRow, EYEBROW } from '@designkatalog/kiste';
  import { formatMet } from '../lib/control.svelte.js';
  import { levels } from '../data.js';

  /** @type {{ items: { id: string, met: number, level: string, text: string }[], title?: string, more?: string, empty?: string }} */
  let { items, title = 'Protokoll', more, empty = 'Keine Meldung in dieser Auswahl.' } = $props();

  /** Stufe der Mission auf die Stufe der Protokollzeile */
  const LEVEL = { info: 'info', ok: 'gut', warn: 'warn', gefahr: 'gefahr' };
</script>

<Surface recipe="nacht" class="ki-dunkel p-4">
  <section data-el="kiste/mission-log" aria-label={title} class="grid gap-2">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class={[EYEBROW, 'text-ki-auf-nacht-leise']}>{title}</h2>
      {#if more}<Link href={more} iconRight="chevron-right">Ganzes Protokoll</Link>{/if}
    </div>
    {#if items.length}
      <Log label={title} tone="nacht" dashed live>
        {#each items as entry (entry.id)}
          {@const level = levels[entry.level] ?? levels.info}
          <LogRow level={LEVEL[entry.level] ?? 'info'} icon={level.icon} levelLabel={level.label} text={entry.text} time={formatMet(entry.met)} quiet={entry.level === 'info'} />
        {/each}
      </Log>
    {:else}
      <p class="py-3 text-ki-klein text-ki-auf-nacht-leise">{empty}</p>
    {/if}
  </section>
</Surface>
