<script>
  // Titelseite: Eilmeldung, Titelzeile mit Datum, Aufmacher und Liveticker nebeneinander, Aktionsleiste mit
  // Lesestand, Liste der Meldungen von heute (Tabelle, am Telefon Zeilen), Meistgelesen und Wetter.
  import { TitleRow, PanelRow, ActionBar, ListPanel, ToggleButton, Button, EmptyState } from '@designkatalog/dateiregie';
  import { lead, today, issueDate } from '../stories.js';
  import { reading, markAllRead, unseen, live } from '../lib/state.svelte.js';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import BreakingAlert from '../parts/BreakingAlert.svelte';
  import LeadStory from '../parts/LeadStory.svelte';
  import LiveTicker from '../parts/LiveTicker.svelte';
  import StoryTable from '../parts/StoryTable.svelte';
  import StoryRows from '../parts/StoryRows.svelte';
  import MostRead from '../parts/MostRead.svelte';
  import WeatherPanel from '../parts/WeatherPanel.svelte';
  import { barLayout } from '../lib/screen.svelte.js';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();
  const phone = $derived(layout === 'phone');

  const onlyUnread = $derived(route.query.nur === 'ungelesen');
  const list = $derived(onlyUnread ? today.filter((s) => !reading.read.includes(s.id)) : today);
  const all = [lead, ...today];
  const readCount = $derived(all.filter((s) => reading.read.includes(s.id)).length);
  const nextUnread = $derived(all.find((s) => !reading.read.includes(s.id)));

  /** @param {boolean} on */
  function setUnread(on) {
    navigate(href({ nur: on ? 'ungelesen' : '' }), { replace: true, keepScroll: true });
  }
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <BreakingAlert {phone} />
  <TitleRow title="Titelseite" text="{issueDate.weekday}, {issueDate.date}, Ausgabe um {live.entries[0]?.time ?? '08:31'} Uhr" />

  <PanelRow>
    <LeadStory story={lead} {phone} />
    <LiveTicker limit={4} {phone} />
  </PanelRow>

  <ActionBar
    layout={barLayout()}
    stats={[
      { label: 'Meldungen', value: all.length },
      { label: 'Gelesen', value: readCount, tone: readCount ? 'gut' : 'leise' },
      { label: 'Neu im Ticker', value: unseen(), tone: unseen() ? 'warn' : 'leise' },
      { label: 'Gemerkt', value: reading.saved.length, tone: 'akzent' },
    ]}
    note={nextUnread ? undefined : 'Alles gelesen. Neue Meldungen erscheinen mit der nächsten Ausgabe.'}
  >
    {#snippet actions()}
      <Button icon="check-double" size={phone ? 'lg' : 'md'} square={phone} aria-label="Alle als gelesen markieren" disabled={!nextUnread} onclick={markAllRead}>{phone ? '' : 'Alle gelesen'}</Button>
      <Button variant="primary" size={phone ? 'lg' : 'md'} iconRight="arrow-right" disabled={!nextUnread} href={nextUnread ? href({ seite: 'artikel', id: nextUnread.id }) : undefined}>
        Nächste ungelesene
      </Button>
    {/snippet}
  </ActionBar>

  <ListPanel title="Heute: {list.length} {list.length === 1 ? 'Meldung' : 'Meldungen'}" label="Meldungen von heute">
    {#snippet tools()}
      <ToggleButton size={phone ? 'lg' : 'sm'} icon="eye-slash" pressed={onlyUnread} onchange={setUnread}>Nur ungelesene</ToggleButton>
    {/snippet}
    {#if !list.length}
      <EmptyState icon="circle-check" title="Alles gelesen">Ohne den Filter stehen hier wieder alle Meldungen von heute.</EmptyState>
    {:else if phone}
      <StoryRows items={list} />
    {:else}
      <StoryTable items={list} />
    {/if}
  </ListPanel>

  <PanelRow>
    <MostRead />
    <WeatherPanel />
  </PanelRow>
</div>
