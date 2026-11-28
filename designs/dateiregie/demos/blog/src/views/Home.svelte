<script>
  // Startansicht und "Gemerkt": Titelzeile, Aufmacher und Filter nebeneinander, Aktionsleiste mit Kennzahlen,
  // darunter die Liste der Beiträge als Karten oder Tabelle (am Telefon als Zeilen).
  import { TitleRow, PanelRow, ActionBar, ListPanel, Segmented, Button, EmptyState } from '@designkatalog/dateiregie';
  import { posts, tagline, blogTitle, filterPosts } from '../posts.js';
  import { saved, comments } from '../lib/state.svelte.js';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import Featured from '../parts/Featured.svelte';
  import PostFilter from '../parts/PostFilter.svelte';
  import PostCards from '../parts/PostCards.svelte';
  import PostTable from '../parts/PostTable.svelte';
  import PostRows from '../parts/PostRows.svelte';
  import { barLayout } from '../lib/screen.svelte.js';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();
  const phone = $derived(layout === 'phone');

  const onlySaved = $derived(route.page === 'gemerkt');
  const filter = $derived({ q: route.query.q ?? '', tag: route.query.tag ?? '', sort: route.query.sort ?? 'neu', only: onlySaved ? saved.ids : null });
  const list = $derived(filterPosts(filter));
  const filtered = $derived(!!(filter.q || filter.tag || filter.sort !== 'neu'));
  const view = $derived(route.query.ansicht === 'tabelle' ? 'tabelle' : 'karten');
  const minutes = $derived(list.reduce((sum, p) => sum + p.minutes, 0));
  const commentCount = $derived(comments.list.filter((c) => list.some((p) => p.id === c.post)).length);

  const title = $derived(onlySaved ? 'Gemerkt' : filter.tag ? filter.tag : blogTitle);
  const text = $derived(onlySaved ? 'Beiträge, die du dir in dieser Sitzung zum Lesen vorgemerkt hast.' : filter.tag ? `Alle Beiträge mit dem Schlagwort ${filter.tag}.` : tagline);
  const listTitle = $derived(`${onlySaved ? 'Gemerkt' : blogTitle}: ${list.length} ${list.length === 1 ? 'Beitrag' : 'Beiträge'}`);

  function reset() {
    navigate(onlySaved ? href({ seite: 'gemerkt' }) : href(), { replace: true, keepScroll: true });
  }
  /** @param {string} v */
  function setView(v) {
    const next = { ...route.query, ansicht: v === 'tabelle' ? 'tabelle' : '' };
    delete next.aufnahme;
    navigate(href(next), { replace: true, keepScroll: true });
  }
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <TitleRow {title} {text} />

  {#if !onlySaved}
    <PanelRow>
      <Featured post={posts[0]} {phone} />
      <PostFilter count={list.length} {phone} />
    </PanelRow>
  {:else}
    <PanelRow alone><PostFilter count={list.length} {phone} /></PanelRow>
  {/if}

  <ActionBar
    layout={barLayout()}
    stats={[
      { label: 'Gezeigt', value: list.length, tone: 'akzent' },
      { label: 'Lesezeit', value: `${minutes} min` },
      { label: 'Kommentare', value: commentCount },
      { label: 'Gemerkt', value: saved.ids.length, tone: saved.ids.length ? 'normal' : 'leise' },
    ]}
    note={filtered ? undefined : 'Zurücksetzen wirkt, sobald ein Filter gesetzt ist.'}
  >
    {#snippet actions()}
      <Button icon="eraser" size={phone ? 'lg' : 'md'} square={phone} aria-label="Filter zurücksetzen" disabled={!filtered} onclick={reset}>{phone ? '' : 'Zurücksetzen'}</Button>
      <Button variant="primary" size={phone ? 'lg' : 'md'} iconRight="arrow-right" disabled={!list.length} href={list.length ? href({ seite: 'artikel', id: list[0].id }) : undefined}>
        {list.length ? 'Ersten Treffer lesen' : 'Kein Treffer'}
      </Button>
    {/snippet}
  </ActionBar>

  <ListPanel title={listTitle} label="Beiträge">
    {#snippet tools()}
      {#if !phone}
        <Segmented
          size="sm"
          label="Darstellung der Liste"
          value={view}
          onchange={setView}
          options={[
            { value: 'karten', label: 'Karten', icon: 'grip' },
            { value: 'tabelle', label: 'Tabelle', icon: 'table-list' },
          ]}
        />
      {/if}
    {/snippet}
    {#if !list.length}
      <EmptyState icon={onlySaved ? 'bookmark' : 'magnifying-glass'} title={onlySaved && !filtered ? 'Noch nichts gemerkt' : 'Kein Beitrag passt'}>
        {onlySaved && !filtered ? 'Das Lesezeichen an einer Karte merkt einen Beitrag vor.' : 'Suche oder Schlagwort lockern, dann erscheinen wieder Beiträge.'}
        {#snippet action()}
          {#if filtered}<Button icon="eraser" size={phone ? 'lg' : 'md'} onclick={reset}>Filter zurücksetzen</Button>{:else}<Button variant="primary" size={phone ? 'lg' : 'md'} href={href()} icon="book-open">Alle Beiträge</Button>{/if}
        {/snippet}
      </EmptyState>
    {:else if phone}
      <PostRows items={list} />
    {:else if view === 'tabelle'}
      <PostTable items={list} />
    {:else}
      <div class="p-3"><PostCards items={list} /></div>
    {/if}
  </ListPanel>
</div>
