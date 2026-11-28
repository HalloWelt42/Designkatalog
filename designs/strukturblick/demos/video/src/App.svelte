<script>
  // Leinwand: Rahmen der Demo. Ab 48rem die Schale (Kopfleiste mit laufender Wiedergabe, Leiste mit Bereichen und
  // Arten, Hauptbereich mit Pfad, Inspektor, Fußleiste), darunter die Telefonform mit Kopf, Inhalt und unterer Leiste.
  // Die Ansicht folgt der Adresse (?seite=...&id=...).
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import {
    Shell, Navbar, Sidebar, SidebarSection, SidebarItem, StatusBar, Breadcrumb, PhoneHeader, PhoneTabBar,
    Card, DescriptionList, IconButton, Toast, StatusDot,
  } from '@designkatalog/strukturblick';
  import design from '../../../design.json';
  import own from '../elements.json';
  import Start from './views/Start.svelte';
  import Watch from './views/Watch.svelte';
  import ContinueView from './views/ContinueView.svelte';
  import Catalog from './parts/Catalog.svelte';
  import UpNext from './parts/UpNext.svelte';
    import { route, href, startRouter } from './lib/router.svelte.js';
  import { layout, watchLayout } from './lib/layout.svelte.js';
  import { playback, positions, saved, toast, closeToast, startClock, started, pause, play } from './lib/store.svelte.js';
  import { titles, titleById, KINDS, kindCount, formatClock, formatMinutes, chaptersFor, nextAfter, PLAYER } from './data.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'video' }))];

  $effect(() => startRouter());
  $effect(() => watchLayout());
  $effect(() => startClock());

  let inspectorOpen = $state(false);

  const VIEWS = {
    start: { title: 'Mediathek', tab: 'start' },
    alle: { title: 'Alle Titel', tab: 'alle' },
    abspielen: { title: 'Abspielen', tab: 'alle' },
    weiterschauen: { title: 'Weiterschauen', tab: 'weiter' },
    merkliste: { title: 'Merkliste', tab: 'merkliste' },
  };
  const page = $derived(route.page in VIEWS ? route.page : 'start');
  const item = $derived(page === 'abspielen' ? titleById(route.id) : null);
  const kind = $derived(page === 'alle' && KINDS.includes(route.id) ? route.id : '');
  const title = $derived(item ? item.title : kind || VIEWS[page].title);
  const crumbs = $derived([
    { label: 'Leinwand', href: href() },
    ...(page === 'abspielen' || kind ? [{ label: 'Alle Titel', href: href('alle') }] : []),
    ...(page !== 'start' ? [{ label: title }] : []),
  ]);
  const now = $derived(playback.id ? titleById(playback.id) : null);

  const tabs = [
    { value: 'start', label: 'Start', icon: 'house', href: href() },
    { value: 'alle', label: 'Titel', icon: 'film', href: href('alle') },
    { value: 'weiter', label: 'Weiter', icon: 'clock-rotate-left', href: href('weiterschauen') },
    { value: 'merkliste', label: 'Merkliste', icon: 'bookmark', href: href('merkliste') },
  ];
  const kindIcons = { Dokumentation: 'video', Spielfilm: 'clapperboard', Reihe: 'layer-group', Wissen: 'lightbulb', Kochen: 'utensils' };
</script>

<DemoKit
  title="{design.name} · Video"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/video/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet view(/** @type {boolean} */ withInspector)}
  {#if page === 'abspielen'}
    <Watch id={route.id} inspector={withInspector} />
  {:else if page === 'alle'}
    <Catalog initial={route.id || 'alle'} />
  {:else if page === 'merkliste'}
    <Catalog savedOnly />
  {:else if page === 'weiterschauen'}
    <ContinueView />
  {:else}
    <Start />
  {/if}
{/snippet}

{#if layout.wide}
  <Shell class="h-dvh" bind:inspectorOpen inspectorLabel={page === 'abspielen' ? 'Als Nächstes und Angaben' : page === 'merkliste' ? 'Weiterschauen' : 'Merkliste'}>
    {#snippet header()}
      <Navbar brand="Leinwand" brandIcon="film" brandHref={href()} label="Kopfleiste der Leinwand">
        {#snippet actions()}
          {#if now}
            <div data-el="strukturblick/video-now-playing" class="flex min-w-0 items-center gap-2 bg-sb-mulde py-1 pr-1 pl-3 sb-mulde">
              <StatusDot tone={playback.playing ? 'good' : 'idle'} label={playback.playing ? 'läuft' : 'angehalten'} />
              <a href={href('abspielen', now.id)} class="max-w-48 truncate text-sb-klein font-semibold text-sb-text-1 no-underline hover:text-sb-akzent sb-fokus">{now.title}</a>
              <span class="font-sb-mono text-sb-klein whitespace-nowrap tabular-nums">{formatClock(positions[now.id])}</span>
              <IconButton
                icon={playback.playing ? 'pause' : 'play'}
                label={playback.playing ? 'Anhalten' : 'Weiter abspielen'}
                size="sm"
                onclick={() => (playback.playing ? pause() : play(now.id))}
              />
            </div>
          {/if}
        {/snippet}
      </Navbar>
    {/snippet}

    {#snippet sidebar()}
      <Sidebar label="Bereiche der Leinwand">
        <SidebarSection title="Mediathek">
          <SidebarItem label="Start" icon="house" href={href()} active={page === 'start'} />
          <SidebarItem label="Alle Titel" icon="film" href={href('alle')} active={(page === 'alle' && !kind) || page === 'abspielen'} count={titles.length} countLabel="Titel" />
          <SidebarItem label="Weiterschauen" icon="clock-rotate-left" href={href('weiterschauen')} active={page === 'weiterschauen'} count={started().length} countLabel="angefangen" />
          <SidebarItem label="Merkliste" icon="bookmark" href={href('merkliste')} active={page === 'merkliste'} count={saved.ids.length} countLabel="gemerkt" />
        </SidebarSection>
        <SidebarSection title="Arten" class="mt-3">
          {#each KINDS as k (k)}
            <SidebarItem label={k} icon={kindIcons[k]} href={href('alle', k)} active={kind === k} count={kindCount(k)} countLabel="Titel" />
          {/each}
        </SidebarSection>
      </Sidebar>
    {/snippet}

    {#snippet main(inspectorToggle)}
      <div class="flex min-h-(--sb-knopf-hoehe) min-w-0 items-center gap-2 px-3 py-2 sb-linie-unten">
        <Breadcrumb items={crumbs} class="min-w-0 flex-1" />
        {@render inspectorToggle()}
      </div>
      <div id="inhalt" class="min-h-0 flex-1 overflow-y-auto p-4">
        {@render view(true)}
      </div>
    {/snippet}

    {#snippet inspector()}
      <div class="flex flex-col gap-3 pt-3">
        {#if item}
          <Card title="Als Nächstes" icon="forward"><UpNext items={nextAfter(item.id)} /></Card>
          <Card title="Angaben" icon="circle-info">
            <DescriptionList
              items={[
                { term: 'Art', value: item.kind },
                ...(item.episode ? [{ term: 'Folge', value: item.episode }] : []),
                { term: 'Jahr', value: String(item.year), mono: true },
                { term: 'Dauer', value: formatMinutes(item.minutes), mono: true },
                { term: 'Kapitel', value: chaptersFor(item.id).length, mono: true },
                { term: 'Kennung', value: item.id, mono: true },
              ]}
            />
          </Card>
        {:else if page === 'merkliste'}
          <Card title="Weiterschauen" icon="clock-rotate-left">
            {#snippet aside()}<span class="font-sb-mono text-sb-klein text-sb-text-2">{started().length}</span>{/snippet}
            {#if started().length}
              <UpNext items={started()} showProgress />
            {:else}
              <p class="m-0 text-sb-klein text-sb-text-3">Nichts angefangen.</p>
            {/if}
          </Card>
        {:else}
          <Card title="Merkliste" icon="bookmark">
            {#snippet aside()}<span class="font-sb-mono text-sb-klein text-sb-text-2">{saved.ids.length}</span>{/snippet}
            {#if saved.ids.length}
              <UpNext items={saved.ids.map(titleById)} />
            {:else}
              <p class="m-0 text-sb-klein text-sb-text-3">Nichts gemerkt.</p>
            {/if}
          </Card>
        {/if}
      </div>
    {/snippet}

    {#snippet footer()}
      <StatusBar label="Zustand der Leinwand" services={[{ tone: 'good', label: 'Verbunden' }]} version={PLAYER.quality}>
        <span class="flex shrink-0 items-center gap-2">
          <StatusDot tone={playback.playing ? 'good' : 'idle'} />
          {#if now}{playback.playing ? 'Wiedergabe' : 'Angehalten'}: {now.title}{:else}Keine Wiedergabe{/if}
        </span>
        <span class="flex shrink-0 items-center gap-2">Lautstärke <span class="font-sb-mono">{playback.muted ? 'aus' : `${playback.volume} %`}</span></span>
      </StatusBar>
    {/snippet}
  </Shell>
{:else}
  <div class="flex min-h-dvh min-w-0 flex-col bg-sb-panel">
    <PhoneHeader
      {title}
      class="sticky top-0"
      backHref={page === 'abspielen' || kind ? href('alle') : undefined}
      backLabel="Zu allen Titeln"
    />
    <main class="min-w-0 flex-1 p-3">
      {@render view(false)}
    </main>
    <div class="sticky bottom-0 z-2">
      {#if now && page !== 'abspielen'}
        <div data-el="strukturblick/video-now-playing" class="flex min-w-0 items-center gap-3 bg-sb-panel px-3 py-1.5 sb-linie-oben">
          <StatusDot tone={playback.playing ? 'good' : 'idle'} label={playback.playing ? 'läuft' : 'angehalten'} />
          <a href={href('abspielen', now.id)} class="flex min-w-0 flex-1 flex-col text-sb-text-1 no-underline">
            <span class="truncate text-sb-klein font-semibold">{now.title}</span>
            <span class="font-sb-mono text-sb-marke text-sb-text-3">{formatClock(positions[now.id])}</span>
          </a>
          <IconButton icon={playback.playing ? 'pause' : 'play'} label={playback.playing ? 'Anhalten' : 'Weiter abspielen'} size="lg" onclick={() => (playback.playing ? pause() : play(now.id))} />
        </div>
      {/if}
      <PhoneTabBar items={tabs} value={VIEWS[page].tab} label="Bereiche der Leinwand" />
    </div>
  </div>
{/if}

{#if toast.text}
  {#key toast.text}
    <Toast tone={toast.tone} duration={5000} onclose={closeToast} action={toast.undo ? 'Rückgängig' : undefined} onaction={() => (toast.undo?.(), closeToast())}>
      {toast.text}
    </Toast>
  {/key}
{/if}
