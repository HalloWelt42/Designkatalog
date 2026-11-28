<script>
  // Missionskontrolle (Leitstand) im Design Strukturblick: Leitstand einer erfundenen Raumfahrtmission.
  // Tablet und Rechner: Schale mit Kopf (Missionsuhr, Halten), Leiste (Ansichten, Messwerte mit Lampen),
  // Hauptbereich, Inspektor (Bodenstationen, Besatzung; am Tablet als Tafel) und Fußleiste mit Funkstrecke.
  // Telefon: Kopf, Uhrleiste, eine Spalte, Reiter unten. Ansichten über ?seite=start|telemetrie|bahn|protokoll&id=.
  // Die Missionszeit läuft im Sekundentakt ($effect mit Aufräumen); alle Werte hängen an ihr.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import {
    Shell,
    Navbar,
    Sidebar,
    SidebarSection,
    SidebarItem,
    StatusBar,
    PhoneHeader,
    PhoneTabBar,
    Toast,
  } from '@designkatalog/strukturblick';
  import { mission } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';

  import Overview from './views/Overview.svelte';
  import Telemetry from './views/Telemetry.svelte';
  import Orbit from './views/Orbit.svelte';
  import Log from './views/Log.svelte';
  import Inspector from './views/Inspector.svelte';
  import MissionClock from './parts/MissionClock.svelte';

  import { route, href, startRouter } from './lib/router.svelte.js';
  import { viewport, watchViewport } from './lib/viewport.svelte.js';
  import { ctrl, readings, startClock, stationStates, reading, metricById } from './lib/control.svelte.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'mission' }))];

  $effect(() => startRouter());
  $effect(() => watchViewport());
  $effect(() => startClock());

  const PAGES = ['start', 'telemetrie', 'bahn', 'protokoll'];
  const page = $derived(PAGES.includes(route.page) ? route.page : 'start');
  const titles = { start: 'Übersicht', telemetrie: 'Telemetrie', bahn: 'Bahn', protokoll: 'Protokoll' };

  const dots = { ok: 'good', warn: 'warn', crit: 'error' };
  const tabs = [
    { value: 'start', label: 'Übersicht', icon: 'gauge-high', href: href('start') },
    { value: 'telemetrie', label: 'Telemetrie', icon: 'wave-square', href: href('telemetrie') },
    { value: 'bahn', label: 'Bahn', icon: 'route', href: href('bahn') },
    { value: 'protokoll', label: 'Protokoll', icon: 'list-ul', href: href('protokoll') },
  ];
  let inspectorOpen = $state(false);

  const link = $derived(reading(metricById('link')));
  const primary = $derived(stationStates().find((s) => s.id === ctrl.primary));
</script>

<DemoKit
  title="{design.name} · Missionskontrolle"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/mission/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet view()}
  {#if page === 'start'}
    <Overview />
  {:else if page === 'telemetrie'}
    <Telemetry id={route.id} />
  {:else if page === 'bahn'}
    <Orbit />
  {:else}
    <Log />
  {/if}
{/snippet}

{#if viewport.wide}
  <Shell class="h-dvh" bind:inspectorOpen inspectorLabel="Stationen und Besatzung">
    {#snippet header()}
      <Navbar brand={mission.title} brandIcon="satellite-dish" brandHref={href('start')}>
        {#snippet actions()}<MissionClock />{/snippet}
      </Navbar>
    {/snippet}

    {#snippet sidebar()}
      <Sidebar label="Ansichten und Messwerte" footer={mission.name} footerIcon="rocket">
        <SidebarSection title="Leitstand">
          {#each tabs as t (t.value)}
            <SidebarItem label={t.label} icon={t.icon} href={t.href} active={page === t.value} count={t.value === 'protokoll' ? ctrl.log.length : undefined} countLabel="Einträge" />
          {/each}
        </SidebarSection>
        <SidebarSection title="Messwerte">
          {#each readings() as m (m.id)}
            <SidebarItem
              label={m.label}
              icon="chart-line"
              href={href('telemetrie', m.id)}
              active={page === 'telemetrie' && (route.id || 'temp') === m.id}
              dot={dots[m.status]}
              dotLabel={m.status === 'ok' ? 'im Soll' : 'Warnung'}
            />
          {/each}
        </SidebarSection>
      </Sidebar>
    {/snippet}

    {#snippet main(inspectorToggle)}
      <div class="flex min-h-(--sb-kopf-hoehe) items-center gap-3 px-3 py-2 sb-linie-unten">
        <h1 class="m-0 min-w-0 flex-1 truncate text-sb-titel font-semibold">{titles[page]}</h1>
        <span class="text-sb-klein whitespace-nowrap text-sb-text-3">{mission.phase}</span>
        {@render inspectorToggle()}
      </div>
      <div data-rollfeld class="min-h-0 flex-1 overflow-y-auto bg-sb-seite p-3">
        {@render view()}
      </div>
    {/snippet}

    {#snippet inspector()}<Inspector />{/snippet}

    {#snippet footer()}
      <StatusBar
        storage={{ tone: link.status === 'ok' ? 'good' : 'warn', label: `Funkstrecke ${link.text} dB` }}
        services={[{ tone: 'good', label: `Haupt: ${primary?.name ?? 'keine'}` }]}
        version="Leitstand 0.1.0"
      >
        <span class="flex shrink-0 items-center gap-2">Telemetrie hohe Rate, 1 Paket je Sekunde</span>
      </StatusBar>
    {/snippet}
  </Shell>
{:else}
  <div class="flex min-h-dvh flex-col bg-sb-seite">
    <div class="sticky top-0 z-10">
      <PhoneHeader title={titles[page]} />
      <MissionClock variant="strip" />
    </div>
    <main class="flex-1 p-3 pb-6">
      {@render view()}
      {#if page === 'start'}
        <div class="mt-3"><Inspector /></div>
      {/if}
    </main>
    <div class="sticky bottom-0 z-10">
      <PhoneTabBar items={tabs} value={page} label="Ansichten" />
    </div>
  </div>
{/if}

{#if ctrl.toast}
  {#key ctrl.toast.id}
    <Toast tone="info" duration={3500} onclose={() => (ctrl.toast = null)}>{ctrl.toast.text}</Toast>
  {/key}
{/if}
