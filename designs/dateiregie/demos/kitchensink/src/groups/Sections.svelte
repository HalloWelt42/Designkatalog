<script>
  // Muster der Gruppe Abschnitte: jeder Abschnitt aus den Bauteilen der anderen Gruppen, bedienbar, alle Zustände.
  import {
    AppShell,
    SectionHead,
    Announcement,
    Hero,
    Marquee,
    FeatureGrid,
    LogoCloud,
    Testimonials,
    Pricing,
    CallToAction,
    Faq,
    Footer,
    DocsLayout,
    Navbar,
    Sidebar,
    SidebarSection,
    RootFolder,
    FolderTree,
    Stepper,
    TitleRow,
    Panel,
    Chip,
    ActionBar,
    FileTable,
    StatusBar,
    Button,
    StatusLight,
    InlineText,
  } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-dr-marke text-dr-text-3';
  const sub = 'text-dr-marke text-dr-text-2';
  const frame = 'overflow-hidden rounded-dr-r3 border border-dr-rand';

  // ---------- Schale ----------
  const STATUS = { tone: 'gut', label: 'Leitstelle bereit', hint: 'Klicken prüft erneut.' };
  const tools = [
    { id: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left', hint: 'Alle Umbenennungen in diesem Stammordner', shortcut: '⌘⇧H' },
    { id: 'vorlagen', label: 'Vorlagen', icon: 'bookmark', iconVariant: 'regular', hint: 'Gespeicherte Anweisungen in Profilen', shortcut: '⌘⇧V' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'sliders', hint: 'Darstellung und Leitstelle', shortcut: '⌘,' },
  ];
  const tree = {
    ablage: { name: 'Ablage', parent: null, children: ['buecher', 'belege', 'fotos'] },
    buecher: { name: 'Bücher', parent: 'ablage', children: [] },
    belege: { name: 'Belege', parent: 'ablage', children: [] },
    fotos: { name: 'Fotos', parent: 'ablage', children: [] },
  };
  let folder = $state('ablage');
  const pathOf = (/** @type {string} */ id) => {
    const out = [];
    for (let at = id; at; at = tree[at].parent) out.unshift({ id: at, name: tree[at].name });
    return out;
  };
  const path = $derived(pathOf(folder));
  const subs = $derived(tree[folder].children.map((c) => ({ id: c, name: tree[c].name })));
  let step = $state('auswahl');
  const steps = [
    { id: 'auswahl', label: 'Auswählen', state: '3 ausgewählt', light: 'gut' },
    { id: 'namen', label: 'Benennen', state: 'nach der Auswahl', light: 'aus' },
    { id: 'ergebnis', label: 'Ergebnis', state: 'nach dem Umbenennen', light: 'aus', disabled: true },
  ];
  const tag = (d, h = 10, m = 30) => new Date(2026, 10, d, h, m);
  const FILES = [
    { id: 'f1', name: 'Atlas der Welt.epub', size: 2516582, modified: tag(12), reason: 'Endung .epub' },
    { id: 'f2', name: 'Der Prozess.epub', size: 1153434, modified: tag(8, 9, 12), reason: 'Endung .epub' },
    { id: 'f3', name: 'Gedichte Sammlung.epub', size: 734003, modified: tag(2, 17, 40), reason: 'Von Hand gewählt' },
    { id: 'f4', name: 'Rechnung 2026-11 Stadtwerke.pdf', size: 186368, modified: tag(14, 7, 55), reason: 'Endung .pdf ist nicht gewählt' },
    { id: 'f5', name: 'Notizen Entwurf.txt', size: 812, modified: tag(15, 11, 2), reason: '"entwurf" ist ausgeschlossen' },
  ];
  let shellSel = $state(['f1', 'f2', 'f3']);
  let bandSel = $state(['f1']);
  const shellStats = $derived([
    { label: 'Ausgewählt', value: shellSel.length, tone: 'akzent' },
    { label: 'Im Filter', value: 2 },
    { label: 'Von Hand', value: 1, tone: 'warn' },
    { label: 'Im Ordner', value: FILES.length },
  ]);

  // ---------- Ankündigung ----------
  let annOpen = $state(true);

  // ---------- Laufband ----------
  const ENDINGS = ['jpg', 'png', 'heic', 'mp4', 'mov', 'm4a', 'flac', 'pdf', 'docx', 'md', 'xlsx', 'csv', 'pptx', 'epub', 'zip', 'json', 'yaml', 'log', 'xtx', ''];
  let paused = $state(false);

  // ---------- Funktionsraster ----------
  const FEATURES = [
    { id: 'f-auswahl', title: 'Gezielt auswählen', text: 'Endungen, Teile des Namens und Haken von Hand ergeben genau die Dateien, die umbenannt werden.', icon: 'filter', href: '#auswahl', linkLabel: 'Zur Auswahl' },
    { id: 'f-regel', title: 'Regel statt Handarbeit', text: 'Vorsilbe, Zähler mit Stellen und Ersetzungen bilden neue Namen; die Vorschau zeigt jede Zeile vorher.', icon: 'pen-ruler', art: 'dokument' },
    { id: 'f-arten', title: 'Jede Art in ihrer Farbe', text: 'Bilder, Videos, Bücher und Tabellen tragen eigene Farben als Schildchen, nie als große Fläche.', icon: 'file-image', art: 'bild' },
    { id: 'f-verlauf', title: 'Alles zurücknehmbar', text: 'Der Verlauf merkt sich jeden Auftrag; Rückgängig setzt die alten Namen wieder ein.', icon: 'clock-rotate-left', art: 'code', href: '#verlauf', linkLabel: 'Zum Verlauf' },
  ];

  // ---------- Logoband ----------
  const SIGNS = [
    { id: 's1', name: 'Fotoarchiv', icon: 'camera' },
    { id: 's2', name: 'Bücherei', icon: 'book-open' },
    { id: 's3', name: 'Tonstudio', icon: 'microphone' },
    { id: 's4', name: 'Planbüro', icon: 'compass-drafting' },
    { id: 's5', name: 'Werkstatt', icon: 'screwdriver-wrench' },
    { id: 's6', name: 'Schule', icon: 'graduation-cap' },
    { id: 's7', name: 'Kanzlei', icon: 'scale-balanced' },
    { id: 's8', name: 'Verein', icon: 'people-group' },
  ];
  const SIGN_LINKS = SIGNS.slice(0, 4).map((s) => ({ ...s, href: `#zeichen-${s.id}` }));

  // ---------- Stimmen ----------
  const VOICES = [
    { id: 'v1', quote: 'Die Vorschau zeigt sofort, was passiert. Erst danach benenne ich um.', name: 'Leitung Ablage', role: 'Büro, Belege', initials: 'LA' },
    { id: 'v2', quote: 'Konflikte sperren nur ihre eigene Zeile; alles andere geht trotzdem durch.', name: 'Archiv', role: 'Fotos und Scans', icon: 'box-archive', tone: 'neutral' },
    { id: 'v3', quote: 'Ohne Leitstelle bleibt jedes Feld von Hand nutzbar, und die Regel tut, was sie verspricht.', name: 'Werkstatt', role: 'Projekte', initials: 'WS', tone: 'info' },
  ];

  // ---------- Preise ----------
  const TIERS = [
    { id: 't1', name: 'Von Hand', eyebrow: 'Ohne Leitstelle', price: '0', unit: 'Dateien je Tag frei', text: 'Filter, Regel und Vorschau, alles von Hand.', features: ['Filter und Endungen', 'Regel mit Zähler', { text: 'Anweisung an die Leitstelle', included: false }, { text: 'Modell prüft je Datei', included: false }], action: 'So beginnen' },
    { id: 't2', name: 'Mit Leitstelle', eyebrow: 'Im Heimnetz', price: '1', unit: 'Leitstelle', text: 'Die Anweisung setzt Filter und Regel selbst.', features: ['Filter und Endungen', 'Regel mit Zähler', 'Anweisung an die Leitstelle', { text: 'Modell prüft je Datei', included: false }], action: 'Leitstelle verbinden', recommended: true },
    { id: 't3', name: 'Mit Modell', eyebrow: 'Rechner mit Modell', price: '2', unit: 'Dienste', text: 'Ein Modell prüft und benennt je Datei.', features: ['Filter und Endungen', 'Regel mit Zähler', 'Anweisung an die Leitstelle', 'Modell prüft je Datei'], action: 'Modell laden', disabled: true, reason: 'Erst die Leitstelle verbinden, dann lässt sich ein Modell laden.' },
  ];
  let chosen = $state('');

  // ---------- Häufige Fragen ----------
  const FAQ = [
    { id: 'q1', question: 'Wird eine Datei überschrieben, wenn zwei gleich heißen?', answer: 'Nein. Gleiche neue Namen sind ein Konflikt; die Zeile bleibt gesperrt, bis du sie von Hand löst.' },
    { id: 'q2', question: 'Kann ich eine Umbenennung zurücknehmen?', answer: 'Ja. Der Verlauf führt jeden Auftrag; Rückgängig setzt die alten Namen wieder ein, auch nach einem Neustart.' },
    { id: 'q3', question: 'Was geschieht ohne Leitstelle?', answer: 'Filter, Regel und Vorschau bleiben von Hand nutzbar. Nur die Anweisung in eigenen Worten braucht die Leitstelle.' },
    { id: 'q4', question: 'Welche Dateien zeigt die Liste nicht?', answer: 'Unsichtbare Dateien und Verweise. Unterordner wählst du in der Seitenleiste.' },
  ];
  let faqOpen = $state(['q1']);

  // ---------- Fußzeile ----------
  const FOOT = [
    { id: 'c1', title: 'Arbeiten', links: [{ label: 'Auswählen', href: '#auswahl' }, { label: 'Benennen', href: '#benennen' }, { label: 'Ergebnis', href: '#ergebnis' }] },
    { id: 'c2', title: 'Werkzeuge', links: [{ label: 'Verlauf', href: '#verlauf' }, { label: 'Vorlagen', href: '#vorlagen' }, { label: 'Einstellungen', href: '#einstellungen' }] },
    { id: 'c3', title: 'Hilfe', links: [{ label: 'Erste Schritte', href: '#start' }, { label: 'Regeln', href: '#regeln' }, { label: 'Tastenkürzel', href: '#tasten' }] },
    { id: 'c4', title: 'Über', links: [{ label: 'Lizenz', href: '#lizenz' }, { label: 'Datenschutz', href: '#daten' }] },
  ];

  // ---------- Dokuseite ----------
  const TOC = [
    { id: 'd1', label: 'Erste Schritte', href: '#doku-start' },
    { id: 'd2', label: 'Stammordner wählen', href: '#doku-stamm', level: 1 },
    { id: 'd3', label: 'Dateien auswählen', href: '#doku-auswahl', level: 1 },
    { id: 'd4', label: 'Regeln', href: '#doku-regeln' },
    { id: 'd5', label: 'Zähler und Stellen', href: '#doku-zaehler', level: 1 },
    { id: 'd6', label: 'Ersetzungen', href: '#doku-ersetzen', level: 1 },
    { id: 'd7', label: 'Rückgängig machen', href: '#doku-zurueck' },
  ];
  let docCurrent = $state('d4');
  const docNames = Object.fromEntries(TOC.map((t) => [t.id, t.label]));
</script>

{#snippet shellSidebar(/** @type {boolean} */ band)}
  <Sidebar layout={band ? 'band' : 'column'}>
    <SidebarSection label="Stammordner"><RootFolder name="Ablage" path="/Users/beispiel/Ablage" /></SidebarSection>
    <SidebarSection label="Ordner"><FolderTree {path} subfolders={subs} onopen={(id) => (folder = id)} /></SidebarSection>
    <SidebarSection label="Ablauf"><Stepper {steps} bind:current={step} /></SidebarSection>
  </Sidebar>
{/snippet}

<Specimen id="dateiregie/app-shell">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-4">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-1">
      <span class={caption}>Rechner: Seitenleiste 16,5rem links, nur die Arbeitsfläche rollt, Statuszeile unten</span>
      <div class={[frame, 'h-[46rem]']}>
        <AppShell>
          {#snippet header()}<Navbar name="Dateiregie" status={STATUS} {tools} />{/snippet}
          {#snippet sidebar(band)}{@render shellSidebar(band)}{/snippet}
          {#snippet status()}<StatusBar path={`/Users/beispiel/${path.map((p) => p.name).join('/')}`} version="v0.6.20" />{/snippet}
          <TitleRow title="Auswählen" text="Filter und Haken bestimmen, welche Dateien umbenannt werden." />
          <Panel title="Filter" icon="filter">
            <div class="flex flex-wrap items-center gap-2">
              <span class={sub}>Name enthält</span>
              <Chip label="roman" onremove={() => {}} />
              <Chip label="2026" onremove={() => {}} />
            </div>
          </Panel>
          <ActionBar stats={shellStats}>
            {#snippet actions()}
              <Button icon="eraser" onclick={() => (shellSel = [])}>Zurücksetzen</Button>
              <Button variant="primary" iconRight="arrow-right" disabled={!shellSel.length}>Weiter: {shellSel.length} Dateien benennen</Button>
            {/snippet}
          </ActionBar>
          <FileTable files={FILES} folder={tree[folder].name} bind:selected={shellSel} maxHeight="none" />
        </AppShell>
      </div>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-1">
      <span class={caption}>schmal (unter 60rem Breite): Seitenleiste als Band oben, Kopf nur mit Symbolen</span>
      <div class={[frame, 'h-[34rem] w-[44rem] max-w-full']}>
        <AppShell>
          {#snippet header()}<Navbar name="Dateiregie" status={STATUS} {tools} />{/snippet}
          {#snippet sidebar(band)}{@render shellSidebar(band)}{/snippet}
          {#snippet status()}<StatusBar version="v0.6.20" work={{ text: 'Dateien werden umbenannt, 3 von 7.', value: 43, cancellable: true }} oncancel={() => {}} />{/snippet}
          <TitleRow title="Auswählen" text="Das Band nimmt höchstens 22 % der Höhe." />
          <FileTable files={FILES} folder="Ablage" bind:selected={bandSel} maxHeight="sm" />
        </AppShell>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/section-head">
  <div class="grid gap-6">
    <SectionHead eyebrow="Ablauf" icon="list-ol" title="In drei Schritten umbenennen" lead="Auswählen, benennen, prüfen. Jeder Schritt zeigt vorher, was er tun wird." />
    <SectionHead eyebrow="Dateiregie" title="Dateien gezielt umbenennen" lead="Schauüberschrift 36 px für den Einstieg einer Seite." size="display" />
    <SectionHead eyebrow="Fragen" title="Mittig gesetzt" lead="Für Kopfbereich und Handlungsaufruf." align="center" />
  </div>
</Specimen>

<Specimen id="dateiregie/announcement" bleed>
  <div class="grid gap-4 p-6">
    <div class="grid gap-1">
      <span class={caption}>über der Kopfleiste, mit Verweis und Schließen</span>
      <div class={frame}>
        {#if annOpen}
          <Announcement tone="info" icon="circle-info" title="Neu in 0.6:" href="#neu" linkLabel="Was ist neu" dismissible bind:open={annOpen}>Rückgängig wirkt jetzt auch nach einem Neustart.</Announcement>
        {:else}
          <div class="flex min-h-dr-h2 items-center gap-3 border-b border-dr-rand bg-dr-bereich px-3"><span class={sub}>Ankündigung geschlossen.</span><Button size="sm" icon="rotate-left" onclick={() => (annOpen = true)}>Zurückholen</Button></div>
        {/if}
        <Navbar name="Dateiregie" status={STATUS} {tools} />
      </div>
    </div>
    <div class="grid gap-2">
      <span class={caption}>Töne: Warnung, gut, Fehler</span>
      <Announcement tone="warn">Wartung der Leitstelle heute ab 18 Uhr; Filter und Regel bleiben von Hand nutzbar.</Announcement>
      <Announcement tone="gut" dismissible>Alle Aufträge aus dem Verlauf sind abgeschlossen.</Announcement>
      <Announcement tone="fehler" title="Leitstelle fehlt." href="#pruefen" linkLabel="Erneut prüfen">Anweisungen lassen sich gerade nicht deuten.</Announcement>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/hero" bleed>
  <div class="grid gap-4 p-6">
    <div class={frame}>
      <Hero
        eyebrow="Werkzeug für Dateien"
        title="Dateien gezielt umbenennen"
        lead="Auswählen, Regel festlegen, Vorschau prüfen: erst dann ändert sich ein Name. Alles bleibt zurücknehmbar."
      >
        {#snippet actions()}
          <Button variant="primary" size="lg" icon="folder-open" iconVariant="regular">Stammordner wählen</Button>
          <Button size="lg" icon="clock-rotate-left">Verlauf ansehen</Button>
        {/snippet}
        {#snippet meta()}
          <StatusLight tone="gut">Leitstelle bereit</StatusLight>
          <span>Fassung <InlineText variant="zahl">0.6.20</InlineText></span>
        {/snippet}
        {#snippet cover()}<Bild bild={bildFuer('pl1')} />{/snippet}
      </Hero>
    </div>
    <div class="grid gap-1">
      <span class={caption}>schmal (unter 48rem Breite): Bild unter dem Text</span>
      <div class={[frame, 'w-[26rem]']}>
        <Hero title="Ordnung in der Ablage" lead="Ruhig, flach, mit Farbe nur dort, wo sie etwas bedeutet." level={2}>
          {#snippet actions()}<Button variant="primary" icon="folder-open" iconVariant="regular">Beginnen</Button>{/snippet}
          {#snippet cover()}<Bild bild={bildFuer('b4')} />{/snippet}
        </Hero>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/marquee">
  <div class="grid gap-3">
    <div class="grid gap-1">
      <span class={caption}>läuft (hält beim Überfahren und beim Fokus); bei reduzierter Bewegung steht es still</span>
      <Marquee items={ENDINGS} label="Unterstützte Endungen" bind:paused />
      <span class={sub}>Gewählt: {paused ? 'angehalten' : 'läuft'}</span>
    </div>
    <div class="grid gap-1">
      <span class={caption}>angehalten über den Knopf</span>
      <Marquee items={ENDINGS.slice(0, 12)} label="Endungen, angehalten" paused />
    </div>
    <div class="grid gap-1">
      <span class={caption}>still (moving false): rollt von Hand, am Ende ausgeblendet</span>
      <Marquee items={ENDINGS} label="Endungen, still" moving={false} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/feature-grid">
  <FeatureGrid eyebrow="Funktionen" icon="layer-group" title="Was Dateiregie kann" lead="Vier Tafeln, gleich hoch, auch wenn ein Satz länger ist." features={FEATURES} />
</Specimen>

<Specimen id="dateiregie/logo-cloud">
  <div class="grid gap-5">
    <LogoCloud eyebrow="Im Einsatz" title="Ablagen, die damit arbeiten" items={SIGNS} />
    <div class="grid gap-1">
      <span class={caption}>als Verweise (Fokus als Fläche), schmal: Raster springt in ganzen Teilen auf zwei</span>
      <div class="w-[22rem]"><LogoCloud items={SIGN_LINKS} label="Beispiele" /></div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/testimonials">
  <Testimonials eyebrow="Stimmen" title="Aus der täglichen Arbeit" items={VOICES} />
</Specimen>

<Specimen id="dateiregie/pricing">
  <div class="grid gap-2">
    <Pricing eyebrow="Ausbau" title="Drei Stufen" lead="Die Stufen zählen nötige Dienste, keine Kosten." tiers={TIERS} onchoose={(t) => (chosen = t.name)} />
    <span class={sub}>Gewählt: {chosen || 'noch keine Stufe'}</span>
  </div>
</Specimen>

<Specimen id="dateiregie/cta">
  <div class="grid gap-3">
    <CallToAction title="Bereit für den ersten Ordner?" text="Nichts wird umbenannt, bevor du die Vorschau gesehen hast.">
      {#snippet actions()}
        <Button icon="clock-rotate-left">Verlauf</Button>
        <Button variant="primary" icon="folder-open" iconVariant="regular">Stammordner wählen</Button>
      {/snippet}
    </CallToAction>
    <CallToAction title="4 Dateien umbenennen" text="2 Konflikte bleiben stehen." note="Umbenennen geht erst, wenn die Vorschau fertig ist.">
      {#snippet actions()}
        <Button icon="arrow-left">Zur Auswahl</Button>
        <Button variant="primary" icon="pen-to-square" disabled>4 Dateien umbenennen</Button>
      {/snippet}
    </CallToAction>
    <div class="w-[26rem]">
      <span class={caption}>schmal: Knöpfe in eigener Zeile</span>
      <CallToAction title="Weiter im Ordner">
        {#snippet actions()}<Button variant="primary" iconRight="arrow-right">Weiter</Button>{/snippet}
      </CallToAction>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/faq">
  <div class="grid gap-2">
    <Faq eyebrow="Hilfe" icon="circle-question" title="Häufige Fragen" items={FAQ} bind:open={faqOpen} />
    <span class={sub}>Offen: {faqOpen.length ? faqOpen.map((id) => FAQ.findIndex((q) => q.id === id) + 1).join(', ') : 'keine'}</span>
  </div>
</Specimen>

<Specimen id="dateiregie/footer" bleed>
  <div class="grid gap-4 p-6">
    <div class={frame}>
      <Footer name="Dateiregie" version="v0.6.20" columns={FOOT}>Arbeitet nur im gewählten Stammordner.</Footer>
    </div>
    <div class="grid gap-1">
      <span class={caption}>schlicht, nur die Zeile</span>
      <div class={frame}><Footer name="Dateiregie" version="v0.6.20" /></div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/docs-layout">
  <div class="grid gap-4">
    <div class={[frame, 'h-[36rem]']}>
      <DocsLayout name="Dateiregie Hilfe" eyebrow="Handbuch" title={docNames[docCurrent]} toc={TOC} bind:current={docCurrent}>
        {#snippet status()}<StatusBar path="Hilfe/Regeln" version="v0.6.20" />{/snippet}
        <p>Eine Regel bildet aus dem alten Namen einen neuen. Sie besteht aus einer Vorsilbe, dem alten Namen oder einem Teil davon und einem Zähler.</p>
        <h2>Zähler und Stellen</h2>
        <p>Der Zähler beginnt bei <code>ab</code> und wächst um <code>Schritt</code>. Mit <code>Stellen</code> = 3 wird aus 7 die <strong>007</strong>, damit die Namen richtig sortiert stehen.</p>
        <ul>
          <li>Die Vorschau zeigt jeden neuen Namen vorher.</li>
          <li>Gleiche neue Namen sind ein Konflikt und bleiben stehen.</li>
        </ul>
        <h2>Ersetzungen</h2>
        <p>Ersetzungen tauschen Teile des Namens, etwa <code>_</code> gegen ein Leerzeichen. Mehr dazu im <a href="#doku-ersetzen">Abschnitt Ersetzungen</a>.</p>
      </DocsLayout>
    </div>
    <div class="grid gap-1">
      <span class={caption}>schmal: Verzeichnis als Band oben</span>
      <div class={[frame, 'h-[28rem] w-[40rem]']}>
        <DocsLayout name="Hilfe" title="Erste Schritte" toc={TOC.slice(0, 3)} current="d1">
          <p>Wähle zuerst einen Stammordner. Dateiregie arbeitet nur darin und in seinen Unterordnern.</p>
        </DocsLayout>
      </div>
    </div>
    <span class={sub}>Gewählt: {docNames[docCurrent]}</span>
  </div>
</Specimen>
