<script>
  // Protokoll: Auswahl nach Stufe und Volltext; die Auswahl erscheint zugleich als Abfrage in der Konsole (jq),
  // mit den ersten Treffern als Ergebnis. Darunter alle passenden Einträge.
  import { Card, Segmented, SearchInput, QueryConsole, Button, CodeBlock } from '@designkatalog/strukturblick';
  import { formatMet } from '@designkatalog/demo-content';
  import EventLog from '../parts/EventLog.svelte';
  import { ctrl } from '../lib/control.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  let level = $state('alle');
  let query = $state('');
  let consoleOpen = $state(true);
  const levels = [
    { value: 'alle', label: 'Alle' },
    { value: 'info', label: 'Hinweis' },
    { value: 'warn', label: 'Warnung' },
    { value: 'ok', label: 'Erfolg' },
  ];
  const needle = $derived(query.trim().toLowerCase());
  const entries = $derived(ctrl.log.filter((e) => (level === 'alle' || e.level === level) && (!needle || e.text.toLowerCase().includes(needle))));
  const expression = $derived(
    [
      '.protokoll[]',
      level !== 'alle' && `select(.stufe == "${level}")`,
      needle && `select(.text | ascii_downcase | contains("${needle}"))`,
    ]
      .filter(Boolean)
      .join('\n  | '),
  );
  const results = $derived(entries.slice(0, 3).map((e) => JSON.stringify({ met: formatMet(e.met), stufe: e.level, text: e.text }, null, 2)));
</script>

<div class="flex flex-col gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <Segmented options={levels} bind:value={level} label="Stufe" size={viewport.wide ? 'md' : 'lg'} wrap />
    <SearchInput bind:value={query} label="Protokoll durchsuchen" placeholder="Meldung suchen" size={viewport.wide ? 'md' : 'lg'} class="min-w-[min(100%,14rem)] flex-1" />
  </div>
  {#if !viewport.wide}
    <Card title="Abfrage" icon="terminal">
      {#snippet aside()}<span class="font-sb-mono text-sb-marke">{entries.length} Treffer</span>{/snippet}
      <CodeBlock code={expression} lang="jq" label="Abfrage in jq" />
    </Card>
  {:else if consoleOpen}
    <QueryConsole
      lang="jq"
      {expression}
      source="protokoll"
      {results}
      timing="1 ms"
      summary="{entries.length} Treffer"
      end={entries.length > 3 ? `und ${entries.length - 3} weitere` : undefined}
      hint={false}
      oncollapse={() => (consoleOpen = false)}
    />
  {:else}
    <Button icon="terminal" onclick={() => (consoleOpen = true)} size={viewport.wide ? 'md' : 'lg'} class="self-start">Abfrage zeigen</Button>
  {/if}
  <Card title="Einträge" icon="list-ul">
    {#snippet aside()}<span class="font-sb-mono text-sb-marke">{entries.length} von {ctrl.log.length}</span>{/snippet}
    <EventLog {entries} label="Protokoll, gefiltert" />
  </Card>
</div>
