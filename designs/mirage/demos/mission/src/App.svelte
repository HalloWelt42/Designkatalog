<script>
  // Leitstand Lumen-3: Rahmen der Demo. Kopfleiste (Marke, Pillen ab lg, Missionszeit und Verbindung),
  // Ansicht nach Adresse (Leitstand oder Telemetrie-Detail), untere Leiste unter lg. Der Sekundentakt der
  // Mission läuft hier, solange die Seite offen ist.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { Navbar, NavPill, Icon, LiveDot } from '@designkatalog/mirage';
  import { mission } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';
  import Home from './views/Home.svelte';
  import Telemetry from './views/Telemetry.svelte';
  import TabBar from './parts/TabBar.svelte';
  import { route, href, startRouter } from './lib/router.svelte.js';
  import { watchTheme, watchMotion } from './lib/theme.svelte.js';
  import { missionState, startMission } from './lib/mission.svelte.js';
  import { formatMet } from './data.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'mission' }))];

  $effect(() => startRouter());
  $effect(() => watchTheme());
  $effect(() => watchMotion());
  $effect(() => startMission());

  let section = $state('leitstand');
  const primary = $derived(missionState.stations.find((s) => s.id === missionState.primary));
  const alarms = $derived(missionState.alarms.length);

  const tabs = $derived([
    { key: 'leitstand', label: 'Leitstand', icon: 'satellite', href: href() },
    { key: 'telemetrie', label: 'Werte', icon: 'chart-line', href: href('start', '', 'telemetrie'), alert: alarms > 0 },
    { key: 'bahn', label: 'Bahn', icon: 'route', href: href('start', '', 'bahn') },
    { key: 'protokoll', label: 'Protokoll', icon: 'list-ul', href: href('start', '', 'protokoll') },
  ]);
  const activeTab = $derived(route.page === 'start' ? section : 'telemetrie');
</script>

<DemoKit
  title="{design.name} · Missionskontrolle"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/mission/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet brand()}
  <a href={href()} class="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70" aria-label="Leitstand {mission.name}, zur Startansicht">
    <span class="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-white shadow-lg shadow-cyan-500/20" aria-hidden="true">
      <Icon name="satellite" class="text-[0.85rem]" />
    </span>
    <span class="leading-tight">
      <span class="block font-semibold tracking-tight text-gray-900 dark:text-white">Leitstand</span>
      <span class="block text-xs text-gray-500 dark:text-gray-400">{mission.name}</span>
    </span>
  </a>
{/snippet}

{#snippet navStart()}
  <span class="mx-2 hidden h-5 w-px bg-gray-300 lg:block dark:bg-white/15" aria-hidden="true"></span>
  <NavPill href={href()} active={route.page === 'start' && section === 'leitstand'} desktopOnly>Übersicht</NavPill>
  <NavPill href={href('start', '', 'telemetrie')} active={route.page === 'telemetrie' || (route.page === 'start' && section === 'telemetrie')} desktopOnly>Telemetrie</NavPill>
  <NavPill href={href('start', '', 'protokoll')} active={route.page === 'start' && section === 'protokoll'} desktopOnly>Protokoll</NavPill>
{/snippet}

{#snippet navEnd()}
  {#if alarms}
    <a
      href={href('telemetrie', missionState.alarms[0].id)}
      class="hidden items-center gap-2 rounded-full bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800 md:inline-flex dark:bg-amber-900/30 dark:text-amber-400"
    >
      <Icon name="triangle-exclamation" class="text-[0.75rem]" />
      {alarms} {alarms === 1 ? 'Warnung' : 'Warnungen'}
    </a>
  {/if}
  <span class="hidden items-center gap-2 rounded-full bg-gray-100 px-3.5 py-2 text-sm text-gray-600 sm:inline-flex dark:bg-mirage dark:text-zinc-400 dark:ring-1 dark:ring-slate-700/50 dark:ring-inset">
    <LiveDot />
    <span class="hidden xl:inline">{primary?.name ?? 'Keine Verbindung'}</span>
    <span class="font-mono font-medium text-gray-900 tabular-nums dark:text-white">{formatMet(missionState.met)}</span>
  </span>
  <span class="flex items-center sm:hidden" title="Verbindung über {primary?.name ?? 'keine Station'}"><LiveDot label="Verbindung steht" /></span>
{/snippet}

<Navbar label="Leitstand" {brand} start={navStart} end={navEnd} />

<main>
  {#if route.page === 'telemetrie'}
    <Telemetry />
  {:else}
    <Home bind:section />
  {/if}
</main>

<TabBar items={tabs} active={activeTab} onselect={(key) => (section = key)} />
