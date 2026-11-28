<script>
  // Mediathek: Titelzeile, Empfehlung und Weiterschauen nebeneinander, Aktionsleiste mit Kennzahlen, Filter nach Art
  // und die Reihen als Karten. Mit ?art= zeigt sie nur Titel dieser Art.
  import { TitleRow, PanelRow, Panel, ActionBar, Button, Segmented, Select, Section, EmptyState, IconLink } from '@designkatalog/dateiregie';
  import { siteTitle, titles, titleById, featuredId, rows, continueIds, kinds, clock } from '../library.js';
  import { list, player, load } from '../lib/state.svelte.js';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import Feature from '../parts/Feature.svelte';
  import ContinueList from '../parts/ContinueList.svelte';
  import VideoCards from '../parts/VideoCards.svelte';
  import { barLayout } from '../lib/screen.svelte.js';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();
  const phone = $derived(layout === 'phone');
  const kind = $derived(route.query.art ?? '');
  const options = [{ value: '', label: 'Alle' }, ...kinds.map((k) => ({ value: k, label: k }))];
  const filtered = $derived(titles.filter((t) => !kind || t.kind === kind));

  /** @param {string} v */
  const setKind = (v) => navigate(href({ art: v }), { replace: true, keepScroll: true });

  function surprise() {
    const pool = filtered.filter((t) => t.id !== player.id);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? filtered[0];
    load(pick.id, true);
    navigate(href({ seite: 'ansehen', id: pick.id }));
  }
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <TitleRow title={kind || siteTitle} text={kind ? `Alle Titel der Art ${kind}.` : 'Dokumentationen, Reihen und Filme für ruhige Abende.'} />

  {#if !kind}
    <PanelRow>
      <Feature title={titleById(featuredId)} {phone} />
      <Panel title="Weiterschauen" icon="clock-rotate-left">
        <ContinueList ids={continueIds} {phone} />
        {#snippet footer()}<IconLink href={href({ seite: 'weiterschauen' })} icon="arrow-right">Alle angefangenen Titel</IconLink>{/snippet}
      </Panel>
    </PanelRow>
  {/if}

  <ActionBar
    layout={barLayout()}
    stats={[
      { label: 'Titel', value: filtered.length, tone: 'akzent' },
      { label: 'Angefangen', value: continueIds.length, tone: 'warn' },
      { label: 'Merkliste', value: list.saved.length },
      { label: 'Heute gesehen', value: clock(player.watched), tone: player.watched ? 'gut' : 'leise' },
    ]}
  >
    {#snippet actions()}
      <Button icon="shuffle" size={phone ? 'lg' : 'md'} square={phone} aria-label="Zufälligen Titel abspielen" onclick={surprise}>{phone ? '' : 'Zufällig'}</Button>
      <Button variant="primary" icon="play" size={phone ? 'lg' : 'md'} href={href({ seite: 'ansehen', id: player.id })}>Zum Abspieler</Button>
    {/snippet}
  </ActionBar>

  <div data-el="dateiregie/video-filter" class="flex flex-wrap items-center gap-x-3 gap-y-2">
    <span class="dr-etikett">Art</span>
    {#if phone}
      <Select options={options} value={kind} size="lg" aria-label="Art der Titel" onchange={setKind} />
    {:else}
      <Segmented label="Art der Titel" options={options} value={kind} onchange={setKind} />
    {/if}
  </div>

  {#if kind}
    {#if filtered.length}
      <VideoCards items={filtered} {phone} eager={4} />
    {:else}
      <EmptyState icon="film" title="Keine Titel dieser Art" />
    {/if}
  {:else}
    {#each rows as row (row.title)}
      <Section title={row.title} icon={row.title === 'Neu' ? 'circle-plus' : 'flask'}>
        <VideoCards items={row.ids.map((id) => titleById(id))} {phone} eager={row.title === 'Neu' ? 4 : 0} />
      </Section>
    {/each}
  {/if}
</div>
