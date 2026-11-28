<script>
  // Protokoll: Suche und Stufen als Pillen mit Zahl grenzen die Meldungen ein; "Notiz" schreibt eine eigene Meldung
  // (Fenster, am Telefon Blatt). Das Jüngste steht oben, neue Meldungen erscheinen im Takt.
  import { SearchInput, Segmented, Button, Dialog, Field, Textarea, ButtonGroup, Heading, Lead } from '@designkatalog/kiste';
  import { ctrl, addNote } from '../lib/control.svelte.js';
  import { levels } from '../data.js';
  import LogList from '../parts/LogList.svelte';

  /** @type {{ phone: boolean, writing?: boolean }} */
  let { phone, writing = $bindable(false) } = $props();

  let query = $state('');
  let level = $state('alle');
  let note = $state('');

  const options = $derived([
    { value: 'alle', label: 'Alle', count: ctrl.log.length },
    ...Object.entries(levels).map(([value, l]) => ({ value, label: l.label, icon: l.icon, count: ctrl.log.filter((e) => e.level === value).length })),
  ]);
  const items = $derived(
    ctrl.log.filter((e) => (level === 'alle' || e.level === level) && (!query.trim() || e.text.toLowerCase().includes(query.trim().toLowerCase()))),
  );

  function save() {
    addNote(note);
    note = '';
    writing = false;
  }
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Protokoll</Heading>
    <Lead><b>{ctrl.log.length}</b> Meldungen, das Jüngste oben</Lead>
  </div>
{/if}

<div class="grid gap-3">
  <div class="flex flex-wrap items-end gap-3">
    <SearchInput bind:value={query} label="Protokoll durchsuchen" placeholder="Suchen" class="min-w-0 flex-[1_1_14rem]" />
    {#if phone}<Button icon="pen" onclick={() => (writing = true)}>Notiz</Button>{/if}
  </div>
  <Segmented bind:value={level} {options} look="pills" label="Stufe der Meldung" />
</div>

<LogList {items} title="{items.length} von {ctrl.log.length} Meldungen" empty="Keine Meldung passt zu Suche und Stufe." />

<Dialog bind:open={writing} title="Notiz ins Protokoll" sub="Erscheint mit der Missionszeit als Info." size="schmal" initial="textarea">
  <Field label="Notiz" hint="{note.trim().length} von 120 Zeichen" error={note.trim().length > 120 ? 'Höchstens 120 Zeichen' : undefined}>
    <Textarea bind:value={note} rows={3} placeholder="Was ist passiert?" />
  </Field>
  {#snippet footer({ form })}
    <ButtonGroup layout={form === 'blatt' ? 'split' : 'row'} align="end" class="w-full">
      <Button variant="quiet" onclick={() => (writing = false)}>Abbrechen</Button>
      <Button variant="primary" icon="check" disabled={!note.trim() || note.trim().length > 120} reason={note.trim() ? 'Höchstens 120 Zeichen' : 'Erst etwas schreiben'} onclick={save}>Eintragen</Button>
    </ButtonGroup>
  {/snippet}
</Dialog>
