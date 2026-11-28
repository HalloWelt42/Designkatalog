<script>
  // Titelseite: Eilmeldung, Kennzahlen (neu, gelesen, gemerkt, Quellen), Aufmacher, Listenleiste und je Ressort ein
  // Abschnitt mit Zählung; Seitenspalte mit Liveticker, Meistgelesen und Wetter. Am Telefon alles untereinander.
  import { Grid, Section, Stat, Panel, Properties, Heading, Lead, Link } from '@designkatalog/kiste';
  import { route, href } from '../lib/router.svelte.js';
  import { reading, view } from '../lib/state.svelte.js';
  import { stories, lead, sections, inSection, sourceList, weather, paper, formatDate, today } from '../stories.js';
  import Breaking from '../parts/Breaking.svelte';
  import StoryCard from '../parts/StoryCard.svelte';
  import StoryList from '../parts/StoryList.svelte';
  import ListBar from '../parts/ListBar.svelte';
  import LiveTicker from '../parts/LiveTicker.svelte';
  import MostRead from '../parts/MostRead.svelte';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();

  const unreadOnly = $derived(route.query.nur === 'neu');
  const unread = $derived(stories.filter((s) => !reading.read.includes(s.id)));
  const pick = (list) => (unreadOnly ? list.filter((s) => !reading.read.includes(s.id)) : list);
  const rest = $derived(pick(stories.filter((s) => !s.lead)));
  const weatherFacts = [
    { key: 'Jetzt', value: `${weather.temp} °C, ${weather.text}` },
    { key: 'Höchstwert', value: `${weather.high} °C` },
    { key: 'Tiefstwert', value: `${weather.low} °C` },
  ];
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>{paper}</Heading>
    <Lead>Ausgabe vom <b>{formatDate(today)}</b></Lead>
  </div>
{/if}

<Breaking {phone} />

<Grid cols={{ base: 2, '@2xl': 4 }}>
  <Stat value={unread.length} label="neu" icon="newspaper" tone={unread.length ? 'warn' : 'normal'} href={href({ nur: unreadOnly ? '' : 'neu' })} />
  <Stat value={reading.read.length} label="gelesen" icon="check" />
  <Stat value={reading.saved.length} label="gemerkt" icon="bookmark" href={href({ seite: 'gemerkt' })} />
  <Stat value={sourceList.length} label="Quellen" icon="satellite-dish" />
</Grid>

<Grid pattern="detail">
  {#if lead && !(unreadOnly && reading.read.includes(lead.id))}<StoryCard story={lead} big level={2} />{/if}
  <div class="grid min-w-0 gap-6">
    <ListBar count={rest.length} text={unreadOnly ? 'ungelesene Meldungen' : 'weitere Meldungen'} {phone} />
    {#if unreadOnly}
      <p class="m-0 text-ki-klein text-ki-tinte-leise">Nur ungelesene. <Link inline href={href()}>Alle zeigen</Link></p>
    {/if}
    <Grid cols={view.look === 'karten' ? { base: 1, '@2xl': 2 } : 1} gap={6}>
      {#each sections as section (section)}
        {@const list = pick(inSection(section).filter((s) => !s.lead))}
        {#if list.length}
          <Section title={section} count="{list.length} {list.length === 1 ? 'Meldung' : 'Meldungen'}">
            {#snippet actions()}<Link href={href({ seite: 'ressort', id: section })} iconRight="chevron-right">Ressort</Link>{/snippet}
            <StoryList items={list} look={view.look} label={section} />
          </Section>
        {/if}
      {/each}
    </Grid>
  </div>
  {#snippet side()}
    <LiveTicker limit={4} />
    <MostRead />
    <Panel title="Wetter in {weather.city}"><Properties items={weatherFacts} label="Wetter" /></Panel>
  {/snippet}
</Grid>
