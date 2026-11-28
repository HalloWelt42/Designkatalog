<script>
  // Protokoll: alle Einträge, neueste oben, filterbar nach Stufe (Segment mit Zahlen) und Suchtext.
  import { TitleRow, ListPanel, Segmented, SearchInput } from '@designkatalog/dateiregie';
  import EventLog from '../parts/EventLog.svelte';
  import { ctrl } from '../lib/control.svelte.js';
  import { LEVELS } from '../data.js';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();

  let level = $state('alle');
  let query = $state('');

  const options = $derived([
    { value: 'alle', label: 'Alle', count: ctrl.log.length },
    ...Object.entries(LEVELS).map(([k, l]) => {
      const count = ctrl.log.filter((e) => e.level === k).length;
      return { value: k, label: l.label, count, disabled: !count && level !== k, title: count ? undefined : `Keine Einträge der Stufe ${l.label}` };
    }),
  ]);
  const entries = $derived(
    ctrl.log.filter((e) => (level === 'alle' || e.level === level) && (!query.trim() || e.text.toLowerCase().includes(query.trim().toLowerCase()))),
  );
</script>

<TitleRow title="Logbuch" text="Jede Meldung des Leitstands mit Missionszeit. Neue Einträge erscheinen oben." />

<ListPanel title="{entries.length} von {ctrl.log.length} Einträgen">
  {#snippet tools()}
    <Segmented {options} bind:value={level} label="Stufe" size={phone ? 'md' : 'sm'} />
    <SearchInput bind:value={query} label="Meldungen durchsuchen" placeholder="Meldung suchen" size={phone ? 'md' : 'sm'} class={phone ? "w-full" : "w-[16rem] max-w-full"} />
  {/snippet}
  <EventLog {entries} compact={phone} caption="Logbuch" />
</ListPanel>
