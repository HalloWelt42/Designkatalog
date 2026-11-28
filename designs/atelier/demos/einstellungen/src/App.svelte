<script>
  // Systemeinstellungen im Stil der Werkbank: Fensterrahmen, Menüleiste, Werkzeugleiste mit Zurück und Vor, Pfad und
  // Suche, links die Bereiche (Teiler zum Ziehen), in der Mitte der Bereich als dichte Formulare, rechts die
  // Tafelspalte mit Änderungen (einzeln zurücknehmbar) und Hinweisen, unten die Statuszeile. Darstellung schaltet
  // wirklich Hell, Dunkel, System und die Schriftgröße (gemeinsame Darstellung des Katalogs).
  // Ansichten: ?seite=<bereich> (Darstellung ist die Startansicht ohne Angabe), ?seite=kuerzel als Dialog.
  // Die Kürzel der Menüs führt die Menüleiste aus (shortcuts); gesperrte nennen ihren Grund in der Statuszeile.
  // Bereichsspalte, Suche und Bereich bleiben eigene Zusammensetzung statt atelier/preferences-window embedded: dort
  // fehlen die Gruppenköpfe der Bereiche, die Suche nach einzelnen Einstellungen mit Sprung und der Teiler.
  import { onMount } from 'svelte';
  import { DemoKit, prefs } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    Breadcrumb,
    Button,
    Container,
    Dialog,
    EmptyState,
    IconButton,
    ListGroup,
    MenuBar,
    Panel,
    PanelDock,
    SearchInput,
    ShortcutList,
    SidebarNav,
    Splitter,
    StatusBar,
    StatusDot,
    StatusItem,
    Toolbar,
    WindowFrame,
    QUIET,
    STATUS_VALUE,
    WINDOW_SIDE,
  } from '@designkatalog/atelier';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { BEREICHE, GRUPPEN, KUERZEL, programm } from './data.js';
  import { META, einstellungen as e } from './lib/einstellungen.svelte.js';
  import Aenderungen from './parts/Aenderungen.svelte';
  import Hilfe from './parts/Hilfe.svelte';
  import Darstellung from './views/Darstellung.svelte';
  import Anzeige from './views/Anzeige.svelte';
  import Ton from './views/Ton.svelte';
  import Tastatur from './views/Tastatur.svelte';
  import Netzwerk from './views/Netzwerk.svelte';
  import Speicher from './views/Speicher.svelte';
  import Info from './views/Info.svelte';

  const elements = [...registry.elements, ...own.elements.map((x) => ({ ...x, group: 'pages', demo: 'einstellungen' }))];
  const ANSICHTEN = { darstellung: Darstellung, anzeige: Anzeige, ton: Ton, tastatur: Tastatur, netzwerk: Netzwerk, speicher: Speicher, info: Info };
  const START = 'darstellung';

  // ---------- Fenster ----------
  let maximiert = $state(true);
  let fenster = $state(/** @type {'offen' | 'klein' | 'zu'} */ ('offen'));
  let kuerzel = $state(false);

  // ---------- Adresse: ?seite=<bereich> oder kuerzel ----------
  let bereit = false;
  function leseAdresse() {
    const s = new URLSearchParams(location.search).get('seite') ?? '';
    kuerzel = s === 'kuerzel';
    if (!kuerzel) e.geheZu(BEREICHE.some((b) => b.value === s) ? s : START);
  }
  // Bereich und Dialog stehen in der Adresse; jeder Wechsel ist ein Schritt im Verlauf des Browsers
  $effect(() => {
    const s = kuerzel ? 'kuerzel' : e.bereich;
    if (!bereit) return;
    const url = new URL(location.href);
    if (s !== START) url.searchParams.set('seite', s);
    else url.searchParams.delete('seite');
    if (url.href !== location.href) history.pushState({ seite: s }, '', url);
  });

  // ---------- Breite der Bereichsspalte ----------
  let seitenBreite = $state(208);
  let seitenVorgabe = $state(208);
  onMount(() => {
    const r = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    seitenVorgabe = seitenBreite = Math.round(13 * r);
    leseAdresse();
    bereit = true;
    addEventListener('popstate', leseAdresse);
    return () => removeEventListener('popstate', leseAdresse);
  });

  // ---------- Suche ----------
  /** @type {HTMLInputElement | undefined} */
  let suchfeld = $state();
  const gefundeneBereiche = $derived(
    e.suche.trim()
      ? GRUPPEN.map((g) => ({ ...g, items: g.items.filter((b) => e.treffer.some((t) => t.bereich === b.value)) })).filter((g) => g.items.length)
      : GRUPPEN,
  );
  const trefferListe = $derived(
    e.treffer.map((t) => ({ id: t.key, label: t.label, icon: BEREICHE.find((b) => b.value === t.bereich)?.icon, meta: t.wert, sub: t.bereichName })),
  );

  // ---------- Befehle und Menüs ----------
  const BEFEHLE = /** @type {Record<string, () => void>} */ ({
    schliessen: () => (fenster = 'zu'),
    undo: () => e.letzteZuruecknehmen(),
    alle: () => e.alleZuruecknehmen(),
    suchen: () => suchfeld?.focus(),
    zurueck: () => e.zurueck(),
    vor: () => e.vor(),
    hell: () => e.setze('thema', 'light'),
    dunkel: () => e.setze('thema', 'dark'),
    system: () => e.setze('thema', 'system'),
    schriftPlus: () => e.schrift(1),
    schriftMinus: () => e.schrift(-1),
    schriftNull: () => e.schrift(0),
    kuerzel: () => (kuerzel = true),
    ...Object.fromEntries(BEREICHE.map((b) => [`bereich-${b.value}`, () => e.geheZu(b.value)])),
  });

  const keinZurueck = 'Noch kein anderer Bereich besucht';
  const keinVor = 'Nichts zum Vorgehen';
  const keineAenderung = 'Noch nichts geändert';
  const letzte = $derived(e.aenderungen.at(-1));

  const menues = $derived([
    {
      label: 'Datei',
      items: [{ id: 'schliessen', label: 'Fenster schließen', icon: 'xmark', shortcut: '⌘W' }],
    },
    {
      label: 'Bearbeiten',
      items: [
        { id: 'undo', label: letzte ? `Zurücknehmen: ${META[letzte.key].label}` : 'Zurücknehmen', icon: 'rotate-left', shortcut: '⌘Z', disabled: !letzte, reason: keineAenderung },
        { id: 'alle', label: 'Alle Änderungen zurücknehmen', icon: 'clock-rotate-left', disabled: !letzte, reason: keineAenderung },
        { type: 'separator' },
        { id: 'suchen', label: 'Einstellung suchen', icon: 'magnifying-glass', shortcut: '⌘F' },
      ],
    },
    {
      label: 'Ansicht',
      items: [
        { id: 'zurueck', label: 'Zurück', icon: 'arrow-left', shortcut: '⌘[', disabled: !e.zurueckListe.length, reason: keinZurueck },
        { id: 'vor', label: 'Vor', icon: 'arrow-right', shortcut: '⌘]', disabled: !e.vorListe.length, reason: keinVor },
        { type: 'separator' },
        { type: 'header', label: 'Bereiche' },
        ...BEREICHE.map((b, i) => ({ id: `bereich-${b.value}`, label: b.label, radio: true, checked: e.bereich === b.value, shortcut: `⌘${i + 1}` })),
        { type: 'separator' },
        { type: 'header', label: 'Darstellung' },
        { id: 'hell', label: 'Hell', radio: true, checked: prefs.theme === 'light' },
        { id: 'dunkel', label: 'Dunkel', radio: true, checked: prefs.theme === 'dark' },
        { id: 'system', label: 'System', radio: true, checked: prefs.theme === 'system' },
        { id: 'schriftPlus', label: 'Schrift größer', icon: 'plus', shortcut: '⌥⌘+' },
        { id: 'schriftMinus', label: 'Schrift kleiner', icon: 'minus', shortcut: '⌥⌘-' },
        { id: 'schriftNull', label: 'Schrift normal', icon: 'text-height', shortcut: '⌥⌘0' },
      ],
    },
    {
      label: 'Hilfe',
      items: [{ id: 'kuerzel', label: 'Tastenkürzel', icon: 'keyboard', shortcut: '⌘/' }],
    },
  ]);

  /** Gesperrter Menüeintrag per Kürzel: Grund in der Statuszeile @param {string} _menu @param {{ label?: string, reason?: string }} x */
  function gesperrt(_menu, x) {
    e.melde(`${x.label}: ${x.reason ?? 'gerade nicht möglich'}`, 'warn');
  }

  const gruppe = $derived(GRUPPEN.find((g) => g.items.some((b) => b.value === e.bereich)));
  const pfad = $derived([
    { label: programm, value: START, icon: 'gear' },
    { label: gruppe?.title ?? '', value: gruppe?.items[0].value },
    { label: e.bereichName, value: e.bereich },
  ]);
  const Ansicht = $derived(ANSICHTEN[/** @type {keyof typeof ANSICHTEN} */ (e.bereich)] ?? Darstellung);
</script>

<DemoKit
  title="{design.name} · Systemeinstellungen"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/einstellungen/"
  darkClass={design.darkClass}
  {elements}
/>

<div class={['fixed inset-0 flex flex-col overflow-hidden bg-at-leiste text-at-basis text-at-text', !maximiert && fenster === 'offen' && 'p-at-l12']}>
  {#if fenster === 'offen'}
    <WindowFrame
      title="{programm} - {e.bereichName}"
      app={programm}
      appIcon="gear"
      bind:maximized={maximiert}
      onminimize={() => (fenster = 'klein')}
      onclose={() => (fenster = 'zu')}
      class="min-h-0 flex-1"
    >
      <MenuBar menus={menues} shortcuts onselect={(_m, x) => x.id && BEFEHLE[x.id]?.()} onblocked={gesperrt} label="Menüleiste Systemeinstellungen">
        {#snippet end()}
          <span class={QUIET}>Änderungen wirken sofort</span>
        {/snippet}
      </MenuBar>

      <Toolbar label="Navigation und Suche">
        <IconButton label="Zurück" icon="arrow-left" shortcut="⌘[" disabled={!e.zurueckListe.length} reason={keinZurueck} onclick={() => e.zurueck()} />
        <IconButton label="Vor" icon="arrow-right" shortcut="⌘]" disabled={!e.vorListe.length} reason={keinVor} onclick={() => e.vor()} />
        <Breadcrumb items={pfad} label="Pfad der Einstellungen" onnavigate={(item) => item.value && e.geheZu(item.value)} />
        <span class="ml-auto inline-flex min-w-0 flex-none items-center gap-at-l6">
          <SearchInput
            bind:value={e.suche}
            bind:ref={suchfeld}
            size="md"
            width="b320"
            label="Einstellung suchen"
            placeholder="Einstellung suchen"
            shortcut="⌘F"
            count={e.suche.trim() ? e.treffer.length : undefined}
          />
        </span>
      </Toolbar>

      <div class="flex min-h-0 flex-1">
        <nav class={[WINDOW_SIDE, 'flex-none py-at-l4']} style:width="{seitenBreite}px" aria-label="Bereiche">
          {#if gefundeneBereiche.length}
            <SidebarNav groups={gefundeneBereiche} value={e.bereich} onchange={(v) => e.geheZu(v)} label="Bereiche" />
          {:else}
            <p class={[QUIET, 'px-at-l8 py-at-l6']} role="status">Kein Bereich passt zur Suche</p>
          {/if}
        </nav>
        <Splitter label="Breite der Bereiche" bind:size={seitenBreite} min={150} max={420} vorgabe={seitenVorgabe} />

        <main class="relative min-h-0 min-w-0 flex-1 overflow-y-auto bg-at-flaeche @container" aria-label={e.suche.trim() ? 'Suchergebnisse' : e.bereichName}>
          <Container size="einstellungen" class="grid content-start gap-at-l8 px-at-l12 pt-at-l10 pb-at-l12">
            {#if e.suche.trim()}
              <h1 class="m-0 text-[calc(1.25rem*var(--at-faktor))] font-bold">Suche: "{e.suche.trim()}"</h1>
              {#if trefferListe.length}
                <p class={QUIET}>{trefferListe.length} {trefferListe.length === 1 ? 'Einstellung' : 'Einstellungen'} gefunden. Enter oder Klick springt hin.</p>
                <ListGroup items={trefferListe} label="Gefundene Einstellungen" onselect={(id) => e.zeige(id)} />
              {:else}
                <EmptyState icon="magnifying-glass" text="Keine Einstellung gefunden. Andere Wörter versuchen, etwa Helligkeit, Lautstärke oder Name." />
              {/if}
            {:else}
              <Ansicht />
            {/if}
          </Container>
        </main>

        <PanelDock label="Tafeln">
          <Panel tabs={[{ id: 'aenderungen', label: 'Änderungen', count: e.aenderungen.length }]} grow>
            {#snippet children()}<Aenderungen />{/snippet}
            {#snippet footer()}
              <Button size="sm" icon="clock-rotate-left" disabled={!e.aenderungen.length} reason={keineAenderung} onclick={() => e.alleZuruecknehmen()}>Alle zurücknehmen</Button>
            {/snippet}
          </Panel>
          <Panel title="Hinweise">
            {#snippet children()}<Hilfe bereich={e.bereich} />{/snippet}
          </Panel>
        </PanelDock>
      </div>

      <StatusBar message={e.meldung} messageTone={e.meldungTon} onmessageend={() => (e.meldung = '')}>
        <StatusItem icon={BEREICHE.find((b) => b.value === e.bereich)?.icon}>{e.bereichName}</StatusItem>
        <StatusItem prio="mittel">Geändert <span class={STATUS_VALUE}>{e.aenderungen.length}</span></StatusItem>
        <StatusItem prio="nebensache">Darstellung <span class={STATUS_VALUE}>{{ light: 'Hell', dark: 'Dunkel', system: 'System' }[prefs.theme]} · {Math.round(prefs.scale * 100)} %</span></StatusItem>
        {#snippet end()}
          <StatusItem><StatusDot tone="gut">Kabel</StatusDot></StatusItem>
          <StatusItem><StatusDot tone={e.werte.funk ? 'gut' : 'aus'}>Funk {e.werte.funk ? 'an' : 'aus'}</StatusDot></StatusItem>
          <StatusItem prio="nebensache"><span class={STATUS_VALUE}>{e.werte.rechnername}</span></StatusItem>
        {/snippet}
      </StatusBar>
    </WindowFrame>
  {:else if fenster === 'klein'}
    <div class="grid flex-1 place-items-center text-at-text-3"><p>{programm} ist abgelegt.</p></div>
    <div class="flex h-at-optionen items-center gap-at-l6 bg-at-flaeche px-at-l8 shadow-[0_-1px_0_var(--at-rand)]">
      <Button icon="gear" onclick={() => (fenster = 'offen')}>{programm}</Button>
    </div>
  {:else}
    <div class="grid flex-1 place-items-center">
      <EmptyState icon="gear" title="Fenster geschlossen" text="Alle Änderungen sind übernommen.">
        {#snippet action()}<Button variant="primary" icon="gear" onclick={() => (fenster = 'offen')}>{programm} öffnen</Button>{/snippet}
      </EmptyState>
    </div>
  {/if}
</div>

<Dialog bind:open={kuerzel} title="Tastenkürzel" size="kuerzel">
  <ShortcutList groups={KUERZEL} />
</Dialog>
