<script>
  // Missionskontrolle (Leitstand Lumen-3) im Design Kiste: die Nachtfläche des Scanners wird zum Leitstand (Vorgabe 5.7).
  // Rechner: Seitenleiste mit Bereichen und Vorgängen, Mittelspalte als Baum (Abschnitte, Messwerte), Inhalt mit
  // Seitenkopf. Tablet: eingeklappte Leiste, Baum als Schublade. Telefon: Kopf mit Markenzeichen, eine Spalte, untere
  // Leiste mit dem erhabenen Knopf "Befehle". Vorgänge als Schublade (am Telefon Vollblatt) mit Fortschritt.
  // Ansichten über ?seite=start|telemetrie|protokoll und &id=; Fenster über &fenster=vorgaenge|befehle|notiz.
  import { DemoKit, setTheme, isDark } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import {
    AppShell,
    Sidebar,
    Tree,
    PageHeader,
    Breadcrumb,
    PhoneHeader,
    TabBar,
    IconButton,
    Button,
    Popover,
    Dialog,
    Drawer,
    Job,
    Toast,
    SearchInput,
  } from '@designkatalog/kiste';
  import { mission } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';

  import Overview from './views/Overview.svelte';
  import Telemetry from './views/Telemetry.svelte';
  import Log from './views/Log.svelte';
  import Commands from './parts/Commands.svelte';

  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { viewport, watchViewport } from './lib/viewport.svelte.js';
  import { ctrl, notes, dismiss, startClock, warnings, running, startJob, cancelJob, stationStates } from './lib/control.svelte.js';
  import { metrics, phases } from './data.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'mission' }))];

  $effect(() => startRouter());
  $effect(() => watchViewport());
  $effect(() => startClock());

  const PAGES = ['start', 'telemetrie', 'protokoll'];
  const page = $derived(PAGES.includes(route.page) ? route.page : 'start');
  const form = $derived(viewport.form);
  const phone = $derived(form === 'handy');

  // Fenster auch über die Adresse, damit jede Ansicht ein eigenes Bild hat
  const initialWindow = new URLSearchParams(location.search).get('fenster');
  let jobsOpen = $state(initialWindow === 'vorgaenge');
  let commandsOpen = $state(initialWindow === 'befehle');
  let writing = $state(initialWindow === 'notiz');
  let treeOpen = $state(false);

  // Gewählter Eintrag in Leiste und unterer Leiste: folgt der Ansicht; "Vorgänge" öffnet nur die Schublade
  let navValue = $state('start');
  $effect(() => {
    navValue = page;
  });
  /** @param {string} id */
  function onnav(id) {
    if (id === 'vorgaenge') {
      jobsOpen = true;
      navValue = page;
    }
  }

  const navItems = $derived([
    { id: 'start', label: 'Leitstand', icon: 'gauge-high', href: href('start') },
    { id: 'telemetrie', label: 'Messwerte', icon: 'chart-line', href: href('telemetrie'), count: warnings().length || undefined, countLabel: 'mit Warnung' },
    { id: 'protokoll', label: 'Protokoll', icon: 'list', href: href('protokoll'), count: ctrl.log.length, countLabel: 'Meldungen' },
  ]);
  const footItems = $derived([{ id: 'vorgaenge', label: 'Vorgänge', icon: 'list-check', count: running().length || undefined, countLabel: 'laufen' }]);

  const tabItems = $derived([
    { id: 'start', label: 'Start', icon: 'gauge-high', href: href('start') },
    { id: 'telemetrie', label: 'Werte', icon: 'chart-line', href: href('telemetrie') },
    { id: 'protokoll', label: 'Protokoll', icon: 'list', href: href('protokoll') },
    { id: 'vorgaenge', label: 'Vorgänge', icon: 'list-check' },
  ]);

  // Baum der Mittelspalte: Abschnitte (wählen den Abschnitt im Leitstand) und Messwerte (führen zum Einzelwert)
  const treeNodes = $derived([
    { id: 'abschnitte', label: 'Abschnitte', icon: 'route', count: phases.length, children: phases.map((p) => ({ id: `p-${p.id}`, label: p.label, icon: p.icon })) },
    {
      id: 'messwerte',
      label: 'Messwerte',
      icon: 'chart-line',
      count: metrics.length,
      children: metrics.map((m) => ({ id: `m-${m.id}`, label: m.label, icon: m.icon })),
    },
  ]);
  let treeQuery = $state('');
  const treeValue = $derived(page === 'telemetrie' ? `m-${metrics.some((m) => m.id === route.id) ? route.id : 'temp'}` : page === 'start' ? `p-${ctrl.mode}` : '');
  let expanded = $state(['abschnitte', 'messwerte']);

  /** @param {string} id */
  function ontree(id) {
    if (id.startsWith('p-')) {
      ctrl.mode = id.slice(2);
      navigate(href('start'));
    } else if (id.startsWith('m-')) navigate(href('telemetrie', id.slice(2)));
    treeOpen = false;
  }

  const titles = { start: 'Leitstand', telemetrie: 'Messwerte', protokoll: 'Protokoll' };
  const help = {
    start: 'Die Nachtfläche zeigt Missionszeit, Abschnitt und Systeme. Kacheln führen zu den Messwerten, Befehle stehen rechts.',
    telemetrie: 'Jede Fläche zeigt einen Messwert mit Verlauf der letzten zwei Minuten. Gewählt steht er rechts im Einzelnen.',
    protokoll: 'Alle Meldungen mit Missionszeit, das Jüngste oben. Stufen und Suche grenzen ein; eine Notiz schreibt selbst hinein.',
  };
  const crumbItems = $derived([
    { id: 'mission', label: mission.name, href: href('start') },
    { id: page, label: titles[page] },
  ]);
  const link = $derived(stationStates().find((s) => s.id === ctrl.primary));
  const toggleTheme = () => setTheme(isDark() ? 'light' : 'dark');
</script>

<DemoKit
  title="{design.name} · Missionskontrolle"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/mission/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet helpButton()}
  <Popover title="Hilfe zu {titles[page]}" align="end">
    {#snippet trigger({ open, toggle, id })}
      <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help aria-expanded={open} aria-controls={id} onclick={toggle} />
    {/snippet}
    <p class="text-ki-klein">{help[page]}</p>
  </Popover>
{/snippet}

<AppShell {form} bind:treeOpen label={titles[page]} treeLabel="Mission" treeIcon="sitemap">
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand="Leitstand"
      brandHref={href('start')}
      label="Bereiche"
      items={navItems}
      footerItems={footItems}
      bind:value={navValue}
      onselect={onnav}
      user={{ name: 'Ruben Faber', detail: 'Flugleitung, Saal 2' }}
      version={mission.name}
      status={link?.contact ? 'verbunden' : 'getrennt'}
      statusLabel={link?.contact ? `Kontakt über ${link.name}` : 'Kein Kontakt'}
      ontheme={toggleTheme}
    />
  {/snippet}

  {#snippet middleHead()}
    <SearchInput bind:value={treeQuery} label="Im Baum suchen" placeholder="Im Baum suchen" class="col-span-3" />
  {/snippet}
  {#snippet middle()}
    <Tree nodes={treeNodes} value={treeValue} bind:expanded query={treeQuery} label="Mission" onselect={ontree} />
  {/snippet}

  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader title={titles[page]} scrolled={ctx.scrolled} brand={ctx.scrolled ? undefined : "Leitstand"}>
        {#snippet actions()}{@render helpButton()}{/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader title={titles[page]}>
        {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
        {#snippet actions()}
          <Button icon="list-check" count={running().length} onclick={() => (jobsOpen = true)}>Vorgänge</Button>
          {#if page === 'protokoll'}<Button variant="primary" icon="pen" onclick={() => (writing = true)}>Notiz</Button>{/if}
        {/snippet}
        {#snippet fixed()}{@render helpButton()}{/snippet}
        {#snippet sub()}
          <span><b>{mission.name}</b>, {mission.phase}</span>
          <span><b>{warnings().length}</b> Warnung{warnings().length === 1 ? '' : 'en'}, <b>{running().length}</b> {running().length === 1 ? 'Vorgang läuft' : 'Vorgänge laufen'}</span>
        {/snippet}
      </PageHeader>
    {/if}
  {/snippet}

  {#if page === 'start'}
    <Overview {phone} />
  {:else if page === 'telemetrie'}
    <Telemetry id={route.id} {phone} />
  {:else}
    <Log {phone} bind:writing />
  {/if}

  {#snippet tabbar(ctx)}
    {#if ctx.form === 'handy'}
      <TabBar items={tabItems} bind:value={navValue} onselect={onnav} scan={{ label: 'Befehle', icon: 'terminal', onclick: () => (commandsOpen = true) }} label="Bereiche" />
    {/if}
  {/snippet}

  <!-- Meldungen in der Ebene der Hülle: Telefon unter dem Kopf, Tablet unten mittig, Rechner unten rechts -->
  {#snippet toasts()}
  {#each notes.list as note (note.id)}
    <Toast
      text={note.text}
      tone={note.tone}
      icon={note.icon}
      onundo={note.undo
        ? () => {
            note.undo?.();
            dismiss(note.id);
          }
        : undefined}
      ondismiss={() => dismiss(note.id)}
      onexpire={() => dismiss(note.id)}
    />
  {/each}
  {/snippet}
</AppShell>

<Drawer bind:open={jobsOpen} title="Vorgänge" sub="Laufen weiter, auch wenn die Schublade zu ist.">
  <div class="grid gap-3">
    {#each ctrl.jobs as job (job.id)}
      <Job title={job.title} state={job.state} value={job.state === 'laeuft' ? Math.round(job.value) : undefined} step={job.state === 'laeuft' ? `${Math.round(job.value)} % erledigt` : undefined} detail={job.detail}>
        {#snippet actions()}
          {#if job.state === 'laeuft'}
            <Button size="sm" variant="quiet" icon="pause" onclick={() => cancelJob(job.id)}>Anhalten</Button>
          {:else if job.state === 'wartet'}
            <Button size="sm" icon="play" disabled={job.id === 'j2' && ctrl.events.find((e) => e.id === 'e1')?.cancelled} reason="Bahnkorrektur abgebrochen" onclick={() => startJob(job.id)}>{job.id === 'j2' ? 'Freigeben' : 'Fortsetzen'}</Button>
          {:else if job.state === 'fertig' && job.id === 'j1'}
            <Button size="sm" icon="rotate-right" onclick={() => startJob(job.id)}>Erneut sichern</Button>
          {/if}
        {/snippet}
      </Job>
    {/each}
  </div>
</Drawer>

<!-- Telefon: Befehle im Blatt hinter dem erhabenen Knopf -->
<Dialog bind:open={commandsOpen} title="Befehle" sub="Jeder Befehl steht danach im Protokoll.">
  <Commands bare />
</Dialog>
