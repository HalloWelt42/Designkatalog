<script>
  import { Badge, StateBadge, FileKindBadge, StatusLight, Counter, Chip, Stat, Surface, Button, ZUSTAND_IDS, ZUSTAENDE, STAT_ROW, ARTEN, LABEL } from '@designkatalog/dateiregie';
  import {
    Panel,
    PanelRow,
    Card,
    TemplateCard,
    Avatar,
    ListGroup,
    Accordion,
    Collapse,
    Carousel,
    Testimonial,
    MediaObject,
    ActionBar,
    TitleRow,
    ListPanel,
    FileTable,
    PreviewTable,
    Result,
    Icon,
    Segmented,
    IconButton,
    AspectRatio,
  } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-dr-marke text-dr-text-3';
  const reason = 'text-dr-marke text-dr-text-2';

  const tones = [
    ['neutral', 'Neutral', 'Bleibt gleich', 'equals'],
    ['akzent', 'Akzent', '7 ausgewählt', 'check'],
    ['gut', 'Gut', 'Bereit', 'circle-check'],
    ['warn', 'Warnung', 'Von Hand', 'hand'],
    ['gefahr', 'Gefahr', 'Konflikt', 'triangle-exclamation'],
    ['info', 'Hinweis', 'Auswahl', 'robot'],
    ['ring', 'Nur Linie', 'Ausgelassen', 'minus'],
  ];

  const endings = ['epub', 'jpg', 'mp4', 'm4a', 'pdf', 'xlsx', 'pptx', 'zip', 'json', 'xtx', ''];

  let parts = $state(['anna', '2026', 'urlaub']);
  let excluded = $state(['entwurf']);

  // Kennzahl wechselt zwischen gefahr und leise, je nachdem ob der Wert über 0 liegt
  let conflicts = $state(2);

  // ---------- Stufe 2 ----------
  const sub = 'text-dr-marke text-dr-text-2';
  let profil = $state('allgemein');
  let tafelAllein = $state(false);

  // Dateien wie in der Vorlage (erfunden)
  const tag = (d, h = 10, m = 30) => new Date(2026, 10, d, h, m);
  const FILES = [
    { id: 'f1', name: 'Atlas der Welt.epub', size: 2516582, modified: tag(12), reason: 'Endung .epub, ohne "entwurf"' },
    { id: 'f2', name: 'Aufnahme Probe.m4a', size: 9751756, modified: new Date(2026, 8, 27, 20, 5), reason: 'Endung .m4a ist nicht gewählt' },
    { id: 'f3', name: 'Bildschirmfoto 2026-11-02.png', size: 812032, modified: new Date(2026, 9, 3, 22, 8), reason: '"rechnung" fehlt im Namen' },
    { id: 'f4', name: 'Der Prozess.epub', size: 1153434, modified: tag(8, 9, 12), reason: 'Endung .epub, ohne "entwurf"' },
    { id: 'f5', name: 'Gedichte Sammlung.epub', size: 734003, modified: tag(2, 17, 40), reason: 'Von Hand gewählt' },
    { id: 'f6', name: 'Märchen Band 2.epub', size: 3355443, modified: tag(1, 8, 0), reason: 'Endung .epub, ohne "entwurf"' },
    { id: 'f7', name: 'Märchen Band 10.epub', size: 3460300, modified: tag(1, 8, 5), reason: 'Endung .epub, ohne "entwurf"' },
    { id: 'f8', name: 'Rechnung 2026-11 Stadtwerke.pdf', size: 186368, modified: tag(14, 7, 55), reason: 'Von Hand abgewählt' },
    { id: 'f9', name: 'Notizen Entwurf.txt', size: 812, modified: tag(15, 11, 2), reason: '"entwurf" ist ausgeschlossen' },
    { id: 'f10', name: 'Tabelle Kosten 2026.xlsx', size: 48230, modified: tag(9, 16, 20), reason: 'Endung .xlsx ist nicht gewählt' },
    { id: 'f11', name: 'Projekt Bericht final.pptx', size: 15938355, modified: tag(5, 12, 0), reason: 'Endung .pptx ist nicht gewählt' },
    { id: 'f12', name: 'Sicherung Ablage.zip', size: 1288490188, modified: tag(3, 23, 59), reason: 'Endung .zip ist nicht gewählt' },
  ];
  let fileSel = $state(['f1', 'f4', 'f6', 'f7']);
  let fileOnly = $state(false);
  let phoneSel = $state(['f1']);
  // lange Liste mit Wächterzeile
  const LONG = Array.from({ length: 430 }, (_, i) => ({ id: `l${i}`, name: `Scan ${String(i + 1).padStart(3, '0')}.pdf`, size: 120000 + i * 731, modified: tag(20, 9, i % 60), reason: 'Endung .pdf' }));

  // Vorschau alt/neu (D4)
  let previewRows = $state([
    { id: 'p1', old: 'Der Prozess.epub', new: 'Buch-001.epub', state: 'bereit' },
    { id: 'p2', old: 'Gedichte Sammlung.epub', new: 'Buch-003.epub', state: 'bereit', manual: true },
    { id: 'p3', old: 'Buch-002.epub', new: 'Buch-002.epub', state: 'gleich' },
    { id: 'p4', old: 'Der Zauberberg.epub', new: 'Buch-005.epub', state: 'konflikt', message: 'Denselben neuen Namen bekäme auch "Märchen Band 10.epub".' },
    { id: 'p5', old: 'Märchen Band 10.epub', new: 'Buch-005.epub', state: 'konflikt', message: 'Denselben neuen Namen bekäme auch "Der Zauberberg.epub".' },
    { id: 'p6', old: 'Rechnung 2026-11 Stadtwerke.pdf', new: 'Buch-006.pdf', state: 'bereit' },
    { id: 'p7', old: 'Notizen Entwurf.txt', new: 'Buch-007.txt', state: 'bereit' },
  ]);
  let previewIn = $state(['p1', 'p2', 'p3', 'p4', 'p5', 'p6']);
  let previewFilter = $state('alle');
  const RULE = { p1: 'Buch-001.epub', p2: 'Buch-002.epub', p6: 'Buch-006.pdf', p7: 'Buch-007.txt' };
  function rename(id, name) {
    previewRows = previewRows.map((r) => (r.id === id ? { ...r, new: name, manual: true, state: 'bereit' } : r));
  }
  function resetName(id) {
    previewRows = previewRows.map((r) => (r.id === id ? { ...r, new: RULE[id] ?? r.new, manual: false } : r));
  }

  // Ergebnis (E1)
  const RESULT = [
    { id: 'e1', before: 'Der Prozess.epub', now: 'Buch-001.epub', done: true },
    { id: 'e2', before: 'Gedichte Sammlung.epub', now: 'Buch-003.epub', done: true },
    { id: 'e3', before: 'Märchen Band 2.epub', now: 'Buch-004.epub', done: true },
    { id: 'e4', before: 'Rechnung 2026-11 Stadtwerke.pdf', now: 'Buch-006.pdf', done: true },
    { id: 'e5', before: 'Der Zauberberg.epub', now: 'Der Zauberberg.epub', done: false, message: 'Denselben neuen Namen bekäme auch "Märchen Band 10.epub".' },
  ];
  const RESULT_BACK = [
    { id: 'r1', before: 'Buch-001.epub', now: 'Der Prozess.epub', done: true },
    { id: 'r2', before: 'Buch-003.epub', now: 'Gedichte Sammlung.epub', done: true },
    { id: 'r3', before: 'Buch-004.epub', now: 'Buch-004.epub', done: false, message: 'Der Name gehört schon der Datei "Märchen Band 2.epub".' },
  ];
  let shownInFolder = $state('');

  // Listengruppe (E2, F1)
  const JOBS = [
    { id: 'j1', title: 'Umbenennung: 4 von 4', icon: 'pen-to-square', meta: '12.11.2026, 10:30 · Bücher' },
    { id: 'j2', title: 'Rückgängig: 2 von 2', icon: 'rotate-left', meta: '11.11.2026, 18:02 · Fotos', led: { tone: 'aus', text: 'zurückgenommen' } },
    { id: 'j3', title: 'Umbenennung: 3 von 5', icon: 'pen-to-square', meta: '10.11.2026, 09:14 · Belege 2026', problem: 'braucht Aufmerksamkeit' },
    { id: 'j4', title: 'Protokoll beschädigt', icon: 'file', meta: 'Zeile 14 lässt sich nicht lesen', disabled: true },
  ];
  let job = $state('j1');
  const PROFILES = [
    { id: 'allgemein', title: 'Allgemein', meta: '3 Vorlagen' },
    { id: 'belege', title: 'Belege', meta: '0 Vorlagen' },
    { id: 'fotos', title: 'Fotos', meta: '0 Vorlagen' },
  ];

  let acc = $state(['a1']);
  let accSingle = $state(['b1']);
  let endungenOffen = $state(false);
  let anweisungOffen = $state(false);
  let slideIndex = $state(0);
  const SLIDES = [
    { key: 'b1', title: 'Leise Oberflächen', text: 'Ruhige Flächen, wenig Farbe, Farbe nur mit Bedeutung.' },
    { key: 'b2', title: 'Das Raster im Kopf', text: 'Gleichartige Bausteine sind gleich groß.' },
    { key: 'b3', title: 'Eine Schrift wählen', text: 'Barlow für Texte, Chakra Petch für Zahlen.' },
    { key: 'b4', title: 'Werkzeuge aufräumen', text: 'Alles Bedienbare hat eine von drei Höhen.' },
    { key: 'b5', title: 'Dunkel ist nicht invertiert', text: 'Im Dunkel tragen Flächenstufen die Tiefe.' },
  ];
  let readyCount = $state(4);
</script>

<Specimen id="dateiregie/badge">
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-3">
      {#each tones as [tone, name, text, icon] (tone)}
        <span class="flex flex-col items-start gap-1"><Badge {tone} {icon}>{text}</Badge><span class={caption}>{name}</span></span>
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Badge tone="akzent">ohne Symbol</Badge>
      <Badge tone="info" icon="layer-group">Profil Allgemein</Badge>
    </div>
    <div class="flex flex-wrap items-center gap-3 rounded-dr-r3 bg-dr-akzent-weich p-3">
      <span class={caption}>auf getönter Fläche: Grund der Tafel</span>
      <Badge tone="akzent" icon="star" surface>Empfohlen</Badge>
      <Badge tone="gut" icon="circle-check" surface>Bereit</Badge>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/state-badge">
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-3">
      {#each ZUSTAND_IDS as state (state)}
        <span class="flex flex-col items-start gap-1"><StateBadge {state} /><span class={caption}>{ZUSTAENDE[state].name}</span></span>
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <StateBadge state="bestaetigt" label="Alter Name zurück" />
      <StateBadge state="konflikt" label="Nicht umbenannt" />
      <StateBadge state="hand" label="Namen" />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/file-kind-badge">
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-3">
      {#each endings as ending (ending)}
        <FileKindBadge {ending} />
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-3">
      {#each ARTEN as kind (kind.art)}
        <span class="flex flex-col items-start gap-1"><FileKindBadge art={kind.art} ending={kind.endungen[0] ?? ''} /><span class={caption}>{kind.name}</span></span>
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <span class={caption}>freies Wort mit Farbe und Symbol der Art:</span>
      <FileKindBadge art="audio" label="Album" />
      <FileKindBadge art="bild" label="Galerie" />
      <FileKindBadge art="dokument" label="Bericht" />
    </div>
    <p class={reason}>Alle Schildchen sind mindestens 68 px breit, damit die Spalte der Liste ruhig steht; unbekannte Endungen wie xtx zählen als Datei.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/status-light">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-6">
      {#each [['gut', 'Gut', 'Kreis'], ['info', 'Hinweis', 'Kreis'], ['warn', 'Warnung', 'Dreieck'], ['fehler', 'Fehler', 'Raute'], ['aus', 'Aus', 'leerer Ring']] as [tone, name, form] (tone)}
        <span class="flex flex-col items-center gap-1"><StatusLight {tone} label={name} /><span class={caption}>{name}</span><span class={caption}>{form}</span></span>
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-6 text-dr-marke text-dr-text-2">
      <StatusLight tone="gut">7 ausgewählt</StatusLight>
      <StatusLight tone="warn">4 bereit, 2 Konflikte</StatusLight>
      <StatusLight tone="fehler">Leitstelle nicht erreichbar</StatusLight>
      <StatusLight tone="aus">nach dem Umbenennen</StatusLight>
    </div>
    <Surface class="inline-flex h-dr-h2 items-center gap-2 px-3 text-dr-klein font-semibold">
      <StatusLight tone="gut">Leitstelle bereit</StatusLight>
    </Surface>
  </div>
</Specimen>

<Specimen id="dateiregie/counter">
  <div class="flex flex-wrap items-center gap-6">
    <span class="flex flex-col items-start gap-1"><span class="text-dr-klein">Alle <Counter value={7} /></span><span class={caption}>Farbe der Umgebung</span></span>
    <span class="flex flex-col items-start gap-1"><span class="text-dr-klein">.epub <Counter value={7} tone="leise" /></span><span class={caption}>Leise</span></span>
    <span class="flex flex-col items-start gap-1"><Counter value={1284} tone="stark" label="Dateien im Ordner" /><span class={caption}>Stark, mit Tausenderpunkt</span></span>
    <span class="flex flex-col items-start gap-1"><Counter value="12.11.2026, 10:30" tone="akzent" /><span class={caption}>Akzent, Zeit</span></span>
    <span class="flex flex-col items-start gap-1"><Counter value="2,4 MB" /><span class={caption}>Mit Einheit</span></span>
  </div>
</Specimen>

<Specimen id="dateiregie/chip">
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-dr-klein text-dr-text-2">Name enthält</span>
      {#each parts as part (part)}
        <Chip label={part} onremove={() => (parts = parts.filter((p) => p !== part))} removeLabel="{part} entfernen" />
      {/each}
      {#if !parts.length}<span class="text-dr-klein text-dr-text-3">leer</span>{/if}
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-dr-klein text-dr-text-2">Enthält nicht</span>
      {#each excluded as part (part)}
        <Chip tone="gefahr" label={part} onremove={() => (excluded = excluded.filter((p) => p !== part))} removeLabel="{part} entfernen" />
      {/each}
      <Chip tone="neutral" icon="layer-group" label="Profil Allgemein" />
      <Chip tone="info" field="Modell" label="prüft je Datei" />
    </div>
    {#if !parts.length || !excluded.length}
      <Button size="sm" icon="rotate-left" onclick={() => ((parts = ['anna', '2026', 'urlaub']), (excluded = ['entwurf']))}>Teile zurückholen</Button>
    {/if}
  </div>
</Specimen>

<Specimen id="dateiregie/stat">
  <div class="space-y-4">
    <Surface class="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2">
      <div class={STAT_ROW}>
        <Stat label="Ausgewählt" value={7} tone="akzent" />
        <Stat label="Im Filter" value={6} />
        <Stat label="Von Hand" value={1} tone="warn" />
        <Stat label="Im Ordner" value={30} tone="leise" />
      </div>
    </Surface>
    <Surface class="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2">
      <div class={STAT_ROW}>
        <Stat label="Bereit" value={4} tone="gut" />
        <Stat label="Bleiben gleich" value={0} tone="leise" />
        <Stat label="Konflikte" value={conflicts} tone={conflicts > 0 ? 'gefahr' : 'leise'} />
        <Stat label="Ausgelassen" value={1} />
        <Stat label="Im Ordner" />
      </div>
    </Surface>
    <div class="flex flex-wrap items-center gap-3">
      <Button size="sm" onclick={() => (conflicts = conflicts > 0 ? 0 : 2)}>{conflicts > 0 ? 'Konflikte lösen' : 'Konflikte zeigen'}</Button>
      <span class={reason}>Konflikte wechseln zwischen Gefahr und leise, je nachdem ob der Wert über 0 liegt; ohne Wert steht ein Strich.</span>
    </div>
    <div class="w-72">
      <p class={[LABEL, 'mb-2']}>schmal: Kennzahlen brechen als Ganzes um</p>
      <Surface class="px-3 py-2">
        <div class={STAT_ROW}>
          <Stat label="Umbenannt" value={4} tone="gut" />
          <Stat label="Nicht umbenannt" value={2} tone="gefahr" />
          <Stat label="Ausgelassen" value={1} />
        </div>
      </Surface>
    </div>
  </div>
</Specimen>

<!-- ======================= Stufe 2 ======================= -->

<Specimen id="dateiregie/panel">
  <div class="grid grid-cols-3 gap-3">
    <Panel title="Filter" icon="filter">
      {#snippet head()}
        <Segmented size="sm" label="Profil" bind:value={profil} options={[{ value: 'allgemein', label: 'Allgemein' }, { value: 'belege', label: 'Belege' }]} />
      {/snippet}
      <p class="dr-klein">Etikett mit Symbol als Titel, rechts die Steuerung im Kopf; der Kopf bricht um, wenn die Tafel schmal wird.</p>
    </Panel>
    <Panel title="Anweisung an die Leitstelle" icon="wand-magic-sparkles">
      <p class="dr-klein">Tafel ohne Steuerung im Kopf. Fast weiße Fläche, 1 px Rand, Ecke 6 px, ruhiger Schatten.</p>
      {#snippet footer()}<Button size="sm" icon="wand-magic-sparkles">Umsetzen</Button>{/snippet}
    </Panel>
    <Panel title={'Profil "Belege" löschen?'} icon="triangle-exclamation" tone="gefahr">
      <p class="text-dr-klein">Tafel für die Löschbestätigung: weicher Gefahrgrund, Titel und Symbol in Gefahrfarbe, Rand neutral.</p>
      {#snippet footer()}<Button size="sm">Behalten</Button><Button size="sm" variant="danger">Endgültig löschen</Button>{/snippet}
    </Panel>
  </div>
  <p class={[sub, 'mt-3']}>Drei Tafeln in einer Reihe sind gleich hoch, der Fuß steht unten.</p>
</Specimen>

<Specimen id="dateiregie/panel-row">
  <div class="grid gap-4">
    <PanelRow alone={tafelAllein}>
      <Panel title="Filter" icon="filter"><p class="dr-klein">Von Hand zuerst: 1,15 Teile.</p></Panel>
      {#if !tafelAllein}
        <Panel title="Anweisung an die Leitstelle" icon="wand-magic-sparkles"><p class="dr-klein">Die Leitstelle als zweite Option: 0,85 Teile, gleich hoch.</p></Panel>
      {/if}
    </PanelRow>
    <div class="flex flex-wrap items-center gap-3">
      <Button size="sm" pressed={tafelAllein} onclick={() => (tafelAllein = !tafelAllein)}>Ohne Leitstelle</Button>
      <span class={sub}>{tafelAllein ? 'Gewählt: allein, die Tafel von Hand nimmt die ganze Breite.' : 'Gewählt: zwei Tafeln nebeneinander.'}</span>
    </div>
    <div class="w-[40rem]">
      <p class={[LABEL, 'mb-2']}>Feld schmaler als 45rem: untereinander</p>
      <PanelRow>
        <Panel title="Regel" icon="wand-magic-sparkles"><p class="dr-klein">Neuer Name, Nummer, Reihenfolge.</p></Panel>
        <Panel title="Anweisung an die Leitstelle" icon="wand-magic-sparkles"><p class="dr-klein">fortlaufend nummerieren</p></Panel>
      </PanelRow>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/card">
  <div class="grid grid-cols-4 gap-3">
    <Card title="Leise Oberflächen" eyebrow="Beitrag" text="Ruhige Flächen, Farbe nur mit Bedeutung." href="#el-dateiregie-card">
      {#snippet cover()}<Bild bild={bildFuer('b1')} eager />{/snippet}
      {#snippet meta()}<span class="dr-zahl">12.11.2026</span> · <span>4 Min.</span>{/snippet}
    </Card>
    <Card title="Das Raster im Kopf" text="Gleichartige Bausteine sind gleich groß, Raster teilen nur in ganzen Teilen." selected>
      {#snippet cover()}<Bild bild={bildFuer('b2')} eager />{/snippet}
      {#snippet badge()}<StateBadge state="bereit" label="Gewählt" />{/snippet}
      {#snippet footer()}<Button size="sm" pressed>Gewählt</Button>{/snippet}
    </Card>
    <Card title="Ohne Bild" text="Fehlt das Bild, bleibt der Platzhalter des Rahmens sichtbar." placeholder ratio="video">
      {#snippet footer()}<Button size="sm">Öffnen</Button>{/snippet}
    </Card>
    <Card title="Nur Text" eyebrow="Hinweis" text="Karte ohne Bildfläche mit Fuß unten; alle Karten der Reihe sind gleich hoch.">
      {#snippet footer()}<Button size="sm" variant="primary" icon="arrow-right">Weiter</Button>{/snippet}
    </Card>
  </div>
</Specimen>

<Specimen id="dateiregie/template-card">
  <div class="grid grid-cols-2 gap-3">
    <TemplateCard title="Alle E-Books ohne Entwürfe" art="auswahl" eingaben={['Endungen: .epub', 'Enthält nicht: entwurf']} anweisung="alle E-Books, außer Entwürfe" zeit="08.11.2026, 10:30" />
    <TemplateCard
      title="Fortlaufend nummerieren"
      art="namen"
      eingaben={['Neuer Name: Beleg-{nr}', 'Nummer: ab 1, Schritt 1, Stellen 3', 'Reihenfolge: Datum', 'Endung: klein schreiben']}
      anweisung={'fortlaufend nummerieren\nwie Beleg-001.pdf'}
      zeit="03.11.2026, 10:30"
      insertReason="Einsetzen geht nur im Schritt Benennen."
    />
    <TemplateCard title="Kopie-Zusatz entfernen" art="namen" eingaben={['Ersetzen: " Kopie" durch ""']} zeit="01.11.2026, 09:00" />
  </div>
  <p class={[sub, 'mt-3']}>Mitte: Einsetzen ist gesperrt; der Grund erscheint als Kurzinfo bei Fokus und beim Verweilen mit dem Zeiger.</p>
</Specimen>

<Specimen id="dateiregie/avatar">
  <div class="space-y-4">
    <div class="flex flex-wrap items-end gap-6">
      {#each [['sm', '28 px'], ['md', '36 px'], ['lg', '44 px']] as [size, text] (size)}
        <span class="flex flex-col items-center gap-1"><Avatar label="Ablage" initials="AB" size={/** @type {any} */ (size)} /><span class={caption}>{text}</span></span>
      {/each}
      <span class="flex flex-col items-center gap-1"><Avatar label="Ordner Fotos" icon="folder" tone="ordner" /><span class={caption}>Ordner</span></span>
      <span class="flex flex-col items-center gap-1"><Avatar label="Rechner" icon="laptop" tone="neutral" /><span class={caption}>Gerät</span></span>
      <span class="flex flex-col items-center gap-1"><Avatar label="Leitstelle" icon="tower-broadcast" tone="info" status="gut" /><span class={caption}>mit Leuchte</span></span>
      <span class="flex flex-col items-center gap-1"><Avatar label="Leitstelle fehlt" initials="LS" tone="neutral" status="fehler" size="lg" /><span class={caption}>Fehler</span></span>
    </div>
    <p class={sub}>Feste Maße: das Quadrat wächst nie mit dem Feld.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/list-group">
  <div class="grid grid-cols-3 gap-4">
    <div class="grid gap-2">
      <p class={LABEL}>Wählbar mit Leuchte und Problem</p>
      <Panel pad="sm"><ListGroup label="Aufträge" items={JOBS} bind:value={job} /></Panel>
      <p class={sub}>Gewählt: {JOBS.find((j) => j.id === job)?.title}</p>
    </div>
    <div class="grid content-start gap-2">
      <p class={LABEL}>Profile</p>
      <Panel pad="sm"><ListGroup label="Profile" items={PROFILES} bind:value={profil} /></Panel>
    </div>
    <div class="grid content-start gap-2">
      <p class={LABEL}>Reine Zeilen im Rahmen</p>
      <ListGroup label="Eingaben" mode="static" framed items={[{ id: 's1', title: 'Endungen', meta: '.epub, .pdf' }, { id: 's2', title: 'Enthält nicht', meta: 'entwurf' }, { id: 's3', title: 'Beginnt mit', meta: 'leer' }]} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/accordion">
  <div class="grid grid-cols-2 gap-4">
    <div class="grid content-start gap-2">
      <p class={LABEL}>Mehrere offen</p>
      <Accordion
        bind:open={acc}
        items={[
          { id: 'a1', title: 'Was macht der Filter?', text: 'Er wählt Dateien nach Endung, Text im Namen und Anfang aus; von Hand gesetzte Haken bleiben.' },
          { id: 'a2', title: 'Wann benennt Dateiregie um?', text: 'Erst mit dem Primärknopf im Schritt Benennen. Die Vorschau ist die Bestätigung.' },
          { id: 'a3', title: 'Lässt sich alles zurücknehmen?', text: 'Ja, über Rückgängig im Ergebnis oder später im Verlauf.' },
          { id: 'a4', title: 'Gesperrt während einer Arbeit', disabled: true },
        ]}
      />
    </div>
    <div class="grid content-start gap-2">
      <p class={LABEL}>Nur einer offen, groß (häufige Fragen)</p>
      <Accordion
        bind:open={accSingle}
        multiple={false}
        size="gross"
        items={[
          { id: 'b1', title: 'Wo liegen die Vorlagen?', text: 'In der Datei vorlagen.json der App, je Profil.' },
          { id: 'b2', title: 'Braucht es die Leitstelle?', text: 'Nein. Ohne sie bleiben alle Felder von Hand nutzbar.' },
        ]}
      />
      <p class={sub}>Offen: {accSingle.length ? 'ein Teil' : 'keiner'}</p>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/collapse">
  <div class="grid grid-cols-2 gap-4">
    <Panel title="Endungen" icon="filter">
      <Collapse bind:open={endungenOffen} more="+9 weitere" less="Weniger">
        {#snippet peek()}
          <div class="flex flex-wrap gap-2">{#each ['epub', 'txt', 'jpg', 'pdf'] as e (e)}<FileKindBadge ending={e} />{/each}</div>
        {/snippet}
        <div class="flex flex-wrap gap-2">{#each ['xtx', 'docx', 'json', 'key', 'm4a', 'mov', 'mp3', 'zip', 'xlsx'] as e (e)}<FileKindBadge ending={e} />{/each}</div>
      </Collapse>
      <p class={sub}>{endungenOffen ? 'Gewählt: offen' : 'Gewählt: zugeklappt'}</p>
    </Panel>
    <div class="grid content-start gap-2">
      <Collapse variant="kopf" title="Anweisung an die Leitstelle" icon="wand-magic-sparkles" bind:open={anweisungOffen}>
        <p class="dr-klein">Zugeklappt als Kopf mit Etikett und Pfeil, offen mit dem Inhalt darunter; so bleibt die Liste am Telefon nah.</p>
        <div><Button size="sm" icon="wand-magic-sparkles">Umsetzen</Button></div>
      </Collapse>
      <p class={sub}>{anweisungOffen ? 'Gewählt: offen' : 'Gewählt: zugeklappt'}</p>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/carousel">
  <div class="grid grid-cols-2 gap-6">
    <div class="grid content-start gap-2">
      <p class={LABEL}>Eine Folie</p>
      <Carousel label="Beiträge" items={SLIDES} bind:index={slideIndex}>
        {#snippet slide(item)}
          <Card title={item.title} text={item.text} ratio="video">{#snippet cover()}<Bild bild={bildFuer(item.key)} eager />{/snippet}</Card>
        {/snippet}
      </Carousel>
    </div>
    <div class="grid content-start gap-2">
      <p class={LABEL}>Zwei Folien zugleich</p>
      <Carousel label="Beiträge paarweise" items={SLIDES} perView={2}>
        {#snippet slide(item)}
          <Card title={item.title} ratio="photo">{#snippet cover()}<Bild bild={bildFuer(item.key)} eager />{/snippet}</Card>
        {/snippet}
      </Carousel>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/testimonial">
  <div class="grid grid-cols-3 gap-3">
    <Testimonial quote="Die Vorschau zeigt sofort, was passiert. Erst danach benenne ich um." name="Leitung Ablage" role="Büro, Belege" initials="LA" />
    <Testimonial quote="Konflikte sperren nur ihre eigene Zeile; alles andere geht trotzdem durch." name="Archiv" role="Fotos und Scans" icon="box-archive" tone="neutral" />
    <Testimonial quote="Ohne Leitstelle bleibt jedes Feld von Hand nutzbar." name="Werkstatt" role="Projekte" initials="WS" tone="info" />
  </div>
</Specimen>

<Specimen id="dateiregie/media-object">
  <div class="grid grid-cols-3 gap-3">
    <MediaObject title="Ablage" text="/Users/beispiel/Ablage" code surface="tafel">
      {#snippet media()}<Icon name="folder-open" class="text-[2rem] text-dr-ordner" />{/snippet}
    </MediaObject>
    <MediaObject title="Auftrag 7f3a9c" text="4 Dateien umbenannt, 12.11.2026, 10:30" surface="tafel">
      {#snippet media()}<Avatar label="Umbenennung" icon="pen-to-square" />{/snippet}
      {#snippet aside()}<IconButton label="Im Ordner zeigen" icon="eye" iconVariant="regular" variant="quiet" size="sm" />{/snippet}
    </MediaObject>
    <MediaObject title="Leise Oberflächen" text="Ruhige Flächen, Farbe nur mit Bedeutung; lange Texte brechen sauber um." align="start" surface="tafel">
      {#snippet media()}<AspectRatio ratio="square" class="w-16">{#snippet cover()}<Bild bild={bildFuer('b1')} eager />{/snippet}</AspectRatio>{/snippet}
    </MediaObject>
  </div>
</Specimen>

<Specimen id="dateiregie/action-bar">
  <div class="grid gap-4">
    <ActionBar
      stats={[
        { label: 'Ausgewählt', value: 7, tone: 'akzent' },
        { label: 'Im Filter', value: 6 },
        { label: 'Von Hand', value: 1, tone: 'warn' },
        { label: 'Im Ordner', value: 30, tone: 'leise' },
      ]}
    >
      {#snippet actions()}
        <Button icon="eraser">Zurücksetzen</Button>
        <Button variant="primary" iconRight="arrow-right">Weiter: 7 Dateien benennen</Button>
      {/snippet}
    </ActionBar>
    <ActionBar
      stats={[
        { label: 'Bereit', value: readyCount, tone: 'gut' },
        { label: 'Bleiben gleich', value: 0, tone: 'leise' },
        { label: 'Konflikte', value: 2, tone: 'gefahr' },
        { label: 'Ausgelassen', value: 1, tone: 'leise' },
      ]}
      note={readyCount ? undefined : 'Gesperrt: keine Zeile ist bereit.'}
    >
      {#snippet actions()}
        <Button icon="arrow-left">Zur Auswahl</Button>
        <Button variant="primary" icon="pen-to-square" disabled={!readyCount}>{readyCount} Dateien umbenennen</Button>
      {/snippet}
    </ActionBar>
    <div class="flex flex-wrap items-center gap-3">
      <Button size="sm" onclick={() => (readyCount = readyCount ? 0 : 4)}>{readyCount ? 'Keine Zeile bereit' : 'Vier Zeilen bereit'}</Button>
      <span class={sub}>Ohne bereite Zeile ist der Primärknopf gesperrt; der Grund steht als Satz unter der Leiste.</span>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div class="w-[30rem]">
        <p class={[LABEL, 'mb-2']}>schmal: Knöpfe rücken in eine eigene Zeile</p>
        <ActionBar stats={[{ label: 'Ausgewählt', value: 0, tone: 'akzent' }, { label: 'Im Filter' }, { label: 'Von Hand', value: 0, tone: 'warn' }, { label: 'Im Ordner', value: 30 }]}>
          {#snippet actions()}<Button icon="eraser" disabled>Zurücksetzen</Button><Button variant="primary" iconRight="arrow-right" disabled>Weiter: 0 Dateien benennen</Button>{/snippet}
        </ActionBar>
      </div>
      <div class="w-[15rem]">
        <p class={[LABEL, 'mb-2']}>Telefon, große Schrift: Raster zwei, Knöpfe brechen um</p>
        <ActionBar layout="telefon" stats={[{ label: 'Bereit', value: 4, tone: 'gut' }, { label: 'Gleich', value: 0, tone: 'leise' }, { label: 'Konflikte', value: 2, tone: 'gefahr' }, { label: 'Ausgelassen', value: 1, tone: 'leise' }]}>
          {#snippet actions()}<IconButton label="Zur Auswahl" icon="arrow-left" size="lg" /><Button variant="primary" size="lg" icon="pen-to-square">4 Dateien umbenennen</Button>{/snippet}
        </ActionBar>
      </div>
      <div class="w-[22rem]">
        <p class={[LABEL, 'mb-2']}>Telefon: Raster vier, Primärknopf voll breit</p>
        <ActionBar layout="telefon" stats={[{ label: 'Bereit', value: 4, tone: 'gut' }, { label: 'Gleich', value: 0, tone: 'leise' }, { label: 'Konflikte', value: 2, tone: 'gefahr' }, { label: 'Ausgelassen', value: 1, tone: 'leise' }]}>
          {#snippet actions()}<IconButton label="Zur Auswahl" icon="arrow-left" size="lg" /><Button variant="primary" size="lg" icon="pen-to-square">4 Dateien umbenennen</Button>{/snippet}
        </ActionBar>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/title-row">
  <div class="grid gap-4">
    <TitleRow title="Auswählen" text="Welche Dateien sollen neue Namen bekommen? Filter setzen oder Haken in der Liste, dazu eine Anweisung an die Leitstelle." />
    <TitleRow title="Benennen" text="Die Vorschau zeigt sofort, was passiert. Erst der Primärknopf benennt um." />
    <TitleRow title="Ergebnis" text="So steht es jetzt im Ordner." />
    <div class="w-72"><p class={[LABEL, 'mb-2']}>schmal: bricht um</p><TitleRow title="Auswählen" text="Filter setzen oder Haken in der Liste." /></div>
  </div>
</Specimen>

<Specimen id="dateiregie/list-panel">
  <div class="grid grid-cols-2 gap-4">
    <ListPanel title="Ablage: 30 Dateien">
      {#snippet tools()}
        <Segmented role="group" size="sm" label="Haken" options={[{ value: 'alle', label: 'Alle' }, { value: 'keine', label: 'Keine' }, { value: 'umkehren', label: 'Umkehren' }]} />
      {/snippet}
      <p class="p-3 dr-klein">Kopfzeile auf Bereichsfläche mit Linie unten, darunter der Inhalt.</p>
    </ListPanel>
    <ListPanel title="Ein sehr langer Listentitel mit Ordnername Belege 2026 und Unterordnern: 1.284 Dateien">
      <p class="p-3 dr-klein">Lange Titel kürzen mit Auslassung; der volle Titel steht im Hinweis.</p>
    </ListPanel>
  </div>
</Specimen>

<Specimen id="dateiregie/file-table">
  <div class="grid gap-6">
    <FileTable files={FILES} folder="Ablage" bind:selected={fileSel} bind:onlySelected={fileOnly} />
    <p class={sub}>Gewählt: {fileSel.length} von {FILES.length}{fileOnly ? ', nur Auswahl' : ''}. Umschalt-Klick setzt einen Bereich; die Köpfe sortieren.</p>
    <div class="grid grid-cols-[24rem_minmax(0,1fr)] gap-6">
      <div class="grid content-start gap-2">
        <p class={LABEL}>Kartenform (Feld unter 704 px)</p>
        <FileTable files={FILES.slice(0, 5)} folder="Bücher" bind:selected={phoneSel} />
      </div>
      <div class="grid content-start gap-2">
        <p class={LABEL}>Leer</p>
        <FileTable files={[]} folder="Gesperrt" />
      </div>
    </div>
    <div class="grid gap-2">
      <p class={LABEL}>Lange Liste: 200 Zeilen, Wächterzeile lädt beim Rollen nach</p>
      <FileTable files={LONG} folder="Scans" maxHeight="sm" showReason={false} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/preview-table">
  <div class="grid gap-6">
    <PreviewTable rows={previewRows} bind:included={previewIn} bind:filter={previewFilter} onrename={rename} onreset={resetName} />
    <p class={sub}>Gewählt: {({ alle: 'Alle', bereit: 'Bereit', gleich: 'Gleich', konflikt: 'Konflikte', ausgelassen: 'Ausgelassen' })[previewFilter]}. Stift öffnet das Feld an Ort und Stelle: Enter übernimmt, Esc verwirft.</p>
    <div class="w-[24rem]">
      <p class={[LABEL, 'mb-2']}>Kartenform</p>
      <PreviewTable rows={previewRows.slice(0, 4)} included={['p1', 'p2', 'p4']} onrename={rename} onreset={resetName} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/result">
  <div class="grid gap-8">
    <Result job="7f3a9c" rows={RESULT} onshow={(id) => (shownInFolder = RESULT.find((r) => r.id === id)?.now ?? '')}>
      {#snippet actions()}
        <Button icon="rotate-left">Rückgängig</Button>
        <Button icon="clock-rotate-left">Verlauf</Button>
        <Button variant="primary" iconRight="arrow-right">Weiter im Ordner</Button>
      {/snippet}
    </Result>
    {#if shownInFolder}<p class={sub}>Im Ordner gezeigt: {shownInFolder}</p>{/if}
    <Result job="7f3a9c" rows={RESULT_BACK} undone>
      {#snippet actions()}
        <Button icon="clock-rotate-left">Verlauf</Button>
        <Button variant="primary" iconRight="arrow-right">Weiter im Ordner</Button>
      {/snippet}
    </Result>
  </div>
</Specimen>
