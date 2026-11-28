<script>
  // Missionskontrolle (Leitstand) im Design Dateiregie: Leitstand einer erfundenen Raumfahrtmission als ruhiges
  // Werkzeug auf warmem Papier. Rechner: Kopfleiste mit Missionsuhr, Seitenleiste (Ansichten, Phasen als Schrittfolge,
  // Messwerte mit Leuchte), Arbeitsfläche mit Statuszeile. Tablet: Seitenleiste als Band oben. Telefon: Kopf mit Mehr,
  // Uhrleiste, eine Spalte, untere Leiste. Ansichten über ?seite=start|telemetrie|bahn|protokoll und &id=.
  // Die Missionszeit läuft im Sekundentakt ($effect mit Aufräumen); alle Werte hängen an ihr.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import {
    Navbar,
    NAVBAR_MARK,
    Sidebar,
    SidebarSection,
    NavItem,
    Stepper,
    StatusLight,
    StatusBar,
    PhoneHeader,
    PhoneTabBar,
    PhoneMore,
    Drawer,
    Dialog,
    Switch,
    Panel,
    ToastStack,
    Icon,
  } from '@designkatalog/dateiregie';
  import design from '../../../design.json';
  import own from '../elements.json';

  import Overview from './views/Overview.svelte';
  import Telemetry from './views/Telemetry.svelte';
  import Orbit from './views/Orbit.svelte';
  import Log from './views/Log.svelte';
  import MissionClock from './parts/MissionClock.svelte';
  import BurnDialog from './parts/BurnDialog.svelte';
  import Schedule from './parts/Schedule.svelte';

  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { viewport, watchViewport } from './lib/viewport.svelte.js';
  import { ctrl, toasts, readings, reading, metricById, stationStates, currentPhase, phaseSteps, startClock } from './lib/control.svelte.js';
  import { STATUS } from './data.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'mission' }))];

  $effect(() => startRouter());
  $effect(() => watchViewport());
  $effect(() => startClock());

  const PAGES = ['start', 'telemetrie', 'bahn', 'protokoll'];
  const page = $derived(PAGES.includes(route.page) ? route.page : 'start');
  const phone = $derived(viewport.tier === 'telefon');

  const views = [
    { id: 'start', label: 'Übersicht', short: 'Start', icon: 'gauge-high' },
    { id: 'telemetrie', label: 'Telemetrie', short: 'Werte', icon: 'wave-square' },
    { id: 'bahn', label: 'Bahn', short: 'Bahn', icon: 'route' },
    { id: 'protokoll', label: 'Logbuch', short: 'Liste', icon: 'list-ul' },
  ];

  // Fenster lassen sich auch über die Adresse öffnen (&fenster=korrektur|ablauf|einstellungen|mehr), etwa für Verweise
  const initialWindow = new URLSearchParams(location.search).get('fenster');
  let burnOpen = $state(initialWindow === 'korrektur');
  let planOpen = $state(initialWindow === 'ablauf');
  let settingsOpen = $state(initialWindow === 'einstellungen');
  let moreOpen = $state(initialWindow === 'mehr');

  const link = $derived(reading(metricById('link')));
  const primary = $derived(stationStates().find((s) => s.id === ctrl.primary));
  const phase = $derived(currentPhase());
  const status = $derived({
    tone: /** @type {'gut' | 'warn' | 'fehler'} */ (STATUS[link.status].light),
    label: `Funk ${link.text} dB`,
    hint: `Empfangspegel über ${primary?.name ?? 'keine Station'}. Klick prüft die Funkstrecke.`,
  });
  const tools = [
    { id: 'plan', label: 'Ablaufplan', icon: 'list-check', hint: 'Alle kommenden Ereignisse' },
    { id: 'settings', label: 'Einstellungen', icon: 'sliders', hint: 'Logbuch und Meldungen' },
  ];

  function checkLink() {
    toasts.push(`Funkstrecke geprüft: ${link.text} dB über ${primary?.name ?? 'keine Station'}, ${STATUS[link.status].label.toLowerCase()}.`, link.status === 'ok' ? 'gut' : 'warn');
  }
  /** @param {string} id */
  function ontool(id) {
    if (id === 'plan') planOpen = true;
    if (id === 'settings') settingsOpen = true;
    if (id === 'burn') burnOpen = true;
  }

  // Gewählter Messwert und gewählte Phase (für die Hervorhebung in der Seitenleiste)
  const metricId = $derived(page === 'telemetrie' ? (metricById(route.id) ? route.id : 'temp') : '');
  const stepCurrent = $derived(page === 'bahn' && phaseSteps().some((s) => s.id === route.id && !s.disabled) ? route.id : phase.phase.id);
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
    <Overview {phone} onburn={() => (burnOpen = true)} onplan={() => (planOpen = true)} />
  {:else if page === 'telemetrie'}
    <Telemetry id={metricId} {phone} />
  {:else if page === 'bahn'}
    <Orbit id={route.id} {phone} />
  {:else}
    <Log {phone} />
  {/if}
{/snippet}

{#snippet sidebar(/** @type {'column' | 'band'} */ layout, /** @type {string} */ cls)}
  <Sidebar {layout} label="Ansichten, Phasen und Messwerte" class={cls}>
    <SidebarSection label="Leitstand">
      <nav aria-label="Ansichten" class="grid gap-0.5">
        {#each views as v (v.id)}
          <NavItem label={v.label} icon={v.icon} href={href(v.id)} current={page === v.id} count={v.id === 'protokoll' ? ctrl.log.length : undefined} />
        {/each}
      </nav>
    </SidebarSection>
    <SidebarSection label="Phasen">
      <Stepper steps={phaseSteps()} current={stepCurrent} label="Phasen der Mission" onselect={(id) => navigate(href('bahn', id))} />
    </SidebarSection>
    <SidebarSection label="Messwerte">
      <nav aria-label="Messwerte" class="grid gap-0.5">
        {#each readings() as m (m.id)}
          <NavItem label={m.label} icon={m.icon} href={href('telemetrie', m.id)} current={metricId === m.id}>
            <StatusLight tone={STATUS[m.status].light} label={STATUS[m.status].label} />
          </NavItem>
        {/each}
      </nav>
    </SidebarSection>
  </Sidebar>
{/snippet}

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="satellite-dish" /></span>
{/snippet}

{#if !phone}
  <div class="min-h-dvh bg-dr-hg">
    <div class="sticky top-0 z-10">
      <Navbar name="Leitstand" {mark} {status} onstatus={checkLink} {tools} {ontool}>
        <MissionClock />
      </Navbar>
    </div>
    {#if viewport.tier === 'rechner'}
      <div class="grid grid-cols-[16.5rem_minmax(0,1fr)]">
        {@render sidebar('column', 'sticky top-(--dr-h3) h-[calc(100dvh-var(--dr-h3))]')}
        <main class="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3 px-4 py-3">
          {@render view()}
          <StatusBar
            version="Leitstand 0.1.0"
            work={{ text: `Telemetrie 1 Paket je Sekunde über ${primary?.name ?? 'keine Station'}, Phase ${phase.phase.label} ${Math.floor(phase.share)} %`, value: phase.share, tone: link.status === 'ok' ? 'info' : 'warn' }}
          />
        </main>
      </div>
    {:else}
      {@render sidebar('band', '')}
      <main class="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3 p-3">
        {@render view()}
        <StatusBar
          version="Leitstand 0.1.0"
          work={{ text: `Telemetrie über ${primary?.name ?? 'keine Station'}, Phase ${phase.phase.label} ${Math.floor(phase.share)} %`, value: phase.share, tone: link.status === 'ok' ? 'info' : 'warn' }}
        />
      </main>
    {/if}
  </div>
{:else}
  <div class="flex min-h-dvh flex-col bg-dr-hg">
    <div class="sticky top-0 z-10">
      <PhoneHeader name="Leitstand" {mark} status={{ tone: status.tone, label: status.label }} onstatus={checkLink} onmore={() => (moreOpen = true)} {moreOpen} />
      <MissionClock variant="leiste" />
    </div>
    <main class="grid flex-1 grid-cols-[minmax(0,1fr)] content-start gap-3 p-3 pb-6">
      {@render view()}
    </main>
    <PhoneTabBar
      label="Ansichten"
      current={page}
      onselect={(id) => navigate(href(id))}
      items={views.map((v) => ({ ...v, label: v.short, light: v.id === 'telemetrie' && readings().some((m) => m.status !== 'ok') ? 'warn' : undefined, lightLabel: 'Warnung' }))}
    />
  </div>
  <Drawer bind:open={moreOpen} title="Mehr" side="bottom">
    <PhoneMore
      items={[
        { id: 'plan', label: 'Ablaufplan', icon: 'list-check' },
        { id: 'burn', label: 'Bahnkorrektur planen', icon: 'rocket', disabled: ctrl.holding, reason: 'Gesperrt, solange der Countdown hält.' },
        { id: 'settings', label: 'Einstellungen', icon: 'sliders' },
      ]}
      onselect={(id) => {
        moreOpen = false;
        ontool(id);
      }}
      status={{ tone: status.tone, label: status.label, text: `Hauptverbindung über ${primary?.name ?? 'keine Station'}.` }}
    />
  </Drawer>
{/if}

<BurnDialog bind:open={burnOpen} />

<Dialog bind:open={planOpen} title="Ablaufplan" size="narrow">
  <p class="dr-klein">Kommende Ereignisse mit Missionszeit. Beim Halten rücken alle mit.</p>
  <Schedule />
</Dialog>

<Dialog bind:open={settingsOpen} title="Einstellungen" size="narrow">
  <Panel title="Logbuch und Meldungen" icon="sliders">
    <div class="grid gap-3">
      <Switch bind:checked={ctrl.routine} help="Alle 15 Sekunden eine Meldung zu Lage, Segeln und Speicher.">Routinemeldungen ins Logbuch</Switch>
      <Switch bind:checked={ctrl.warnToasts} help="Verlässt ein Messwert das Soll, erscheint eine Meldung unten.">Warnungen als Meldung zeigen</Switch>
    </div>
  </Panel>
</Dialog>

<ToastStack {toasts} />
