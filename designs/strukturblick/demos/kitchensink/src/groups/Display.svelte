<script module>
  // Beispieldaten der Anzeige-Muster: Bestellungen, Kunden, Dienste, Felder und Pfade wie in den Entwürfen, Namen erfunden.
  export const BESTELLUNGEN = {
    quelle: 'Kasse Süd',
    stand: '2026-11-10T08:15:00+01:00',
    bestellungen: [
      {
        nr: 'B-24017',
        datum: '2026-11-09',
        kunde: { name: 'Lena Vogt', plz: '04109', stadt: 'Leipzig' },
        positionen: [
          { artikel: 'Apfelsaft naturtrüb 1 l', menge: 6, preis: 2.49 },
          { artikel: 'Bergkäse 300 g', menge: 1, preis: 6.9 },
        ],
        bezahlt: true,
      },
      {
        nr: 'B-24018',
        datum: '2026-11-09',
        kunde: { name: 'Paul Richter', plz: '04155', stadt: 'Leipzig' },
        positionen: [
          { artikel: 'Apfelsaft naturtrüb 1 l', menge: 6, preis: 2.59 },
          { artikel: 'Roggenbrot 750 g', menge: 1, preis: 3.8 },
          { artikel: 'Honig 500 g', menge: 2, preis: 7.8 },
        ],
        bezahlt: false,
      },
      {
        nr: 'B-24019',
        datum: '2026-11-10',
        kunde: { name: 'Mira Hahn', plz: '01067', stadt: 'Dresden' },
        positionen: [{ artikel: 'Bergkäse 300 g', menge: 2, preis: 6.9 }],
        bezahlt: true,
      },
    ],
    notiz: null,
  };

  export const HINWEISE = {
    '.stand': [{ kind: 'pattern', label: 'Datum und Zeit' }],
    '.bestellungen[0].nr': [{ kind: 'pattern', label: 'eindeutig' }],
    '.bestellungen[1].nr': [{ kind: 'pattern', label: 'eindeutig' }],
    '.bestellungen[1].datum': [{ kind: 'pattern', label: 'Datum' }],
    '.bestellungen[1].kunde.plz': [{ kind: 'suggestion', label: 'Text, sieht aus wie Zahl', title: 'Steht als Text, führende Null bleibt erhalten' }],
    '.bestellungen[1].positionen[0].preis': [{ kind: 'changed' }],
  };

  export const KUNDEN = [
    { _zeile: 2, kundennr: 'K-10002', name: 'Sabine Kraus', plz: '04109', ort: 'Leipzig', umsatz: 2418.9 },
    { _zeile: 5, kundennr: 'K-10005', name: 'Tobias Engel', plz: '04155', ort: 'Leipzig', umsatz: 312.4 },
    { _zeile: 9, kundennr: 'K-10009', name: 'Aylin Demir', plz: '04177', ort: 'leipzig', umsatz: 87.15 },
    { _zeile: 14, kundennr: 'K-10014', name: 'Jens Albers', plz: '04229', ort: 'Leipzig ', umsatz: 1203 },
    { _zeile: 21, kundennr: 'K-10021', name: 'Paula Sommer', plz: '04103', ort: 'Lpz.', umsatz: 54.6 },
    { _zeile: 26, kundennr: 'K-10026', name: 'Henrik Vogel', plz: '01067', ort: 'Dresden', umsatz: 760.25 },
    { _zeile: 33, kundennr: 'K-10033', name: 'Leonie Becker', plz: '', ort: 'Halle (Saale)', umsatz: 129.9 },
    { _zeile: 38, kundennr: 'K-10038', name: 'Marek Nowak', plz: '04157', ort: 'Leipzig', umsatz: 4410 },
  ];
  export const KUNDEN_SPALTEN = [
    {
      key: 'kundennr', label: 'kundennr', fixed: true, width: 12,
      type: { label: 'Text', tone: 'second', title: 'Sicher Text' },
      profile: ['leer 0 %', '2.315 verschiedene'], warn: '3 doppelt',
      bar: { parts: [{ value: 100, label: 'eindeutig', tone: 'accent' }] },
    },
    {
      key: 'name', label: 'name', width: 13, type: { label: 'Text', tone: 'second' }, profile: ['leer 0 %', '2.297 verschiedene'],
      bar: { parts: [{ value: 100, label: 'verschieden', tone: 'accent' }] },
    },
    {
      key: 'plz', label: 'plz', width: 13, mono: true,
      type: { label: 'Text, sieht aus wie Zahl', tone: 'accent', title: 'Steht als Text, führende Null bleibt erhalten' },
      profile: ['leer 0,4 %', '512 verschiedene'],
      bar: { parts: [{ value: 6, label: '04109', tone: 'accent' }, { value: 5, label: '04155', tone: 'second' }, { value: 4, label: '04177', tone: 'liste' }, { value: 4, label: '01067', tone: 'text' }, { value: 1, label: 'leer', tone: 'warn' }], },
    },
    {
      key: 'ort', label: 'ort', width: 13, type: { label: 'Text', tone: 'second' }, profile: ['leer 0 %', '148 verschiedene'], warn: '2 Formate',
      bar: { parts: [{ value: 286, label: 'Berlin', tone: 'accent' }, { value: 241, label: 'Hamburg', tone: 'second' }, { value: 198, label: 'München', tone: 'liste' }, { value: 52, label: 'Leipzig', tone: 'text' }], total: 1000 },
    },
    {
      key: 'umsatz', label: 'umsatz', width: 12, align: 'right', mono: true,
      type: { label: 'Text, sieht aus wie Betrag', tone: 'accent', title: 'Komma als Dezimalzeichen, Punkt für Tausender' },
      profile: ['leer 0 %', 'Spanne 0,50 bis 9.870'],
      bar: { bars: [3, 8, 14, 20, 16, 11, 7, 4, 2, 1, 1] },
    },
  ];

  export const DIENSTE = `# Dienste im Netz, Stand November
version: 3
standard: &standard
  neustart: immer
  gesundheit: &gesundheit
    pfad: /gesund
    intervall: 30s
    versuche: 3

dienste:
  - name: ablage
    <<: *standard
    port: 8420
    pfad: /ablage
    gesundheit: *gesundheit
  - name: verteiler
    <<: *standard
    port: 8531
    port: 8530
    pfad: /verteiler
    gesundheit:
      <<: *gesundheit
      intervall: 10s
  - name: suche
    <<: *standard
    port: 8600
    pfad: /suche
  - name: bilder
    <<: *standard
    port: 8610
    aktiv: false
    notiz: null
    gesundheit: *gesundheitt
`;
  export const DIENSTE_BEFUNDE = [
    { line: 19, col: 5, length: 4, level: 'warn', message: 'Schlüssel port steht doppelt (auch Zeile 18), es gilt 8530' },
    { line: 33, col: 17, length: 12, level: 'error', message: 'Anker *gesundheitt gibt es nicht, gemeint ist wohl *gesundheit', fix: 'In *gesundheit ändern' },
  ];

  export const ABFRAGEN = {
    jq: {
      expression: '.bestellungen[]\n| select(.bezahlt | not)\n| {nr, kunde: .kunde.name, summe}',
      results: ['{\n  "nr": "B-24018",\n  "kunde": "Paul Richter",\n  "summe": 34.94\n}', '{\n  "nr": "B-24021",\n  "kunde": "Karl Weiß",\n  "summe": 41.38\n}'],
      summary: '2 Ergebnisse', end: 'Ende, 2 Ergebnisse aus 128 Bestellungen', timing: '12 ms', hits: 2,
    },
    sql: {
      expression: 'SELECT ort, count(*) AS anzahl\nFROM kunden\nGROUP BY ort\nORDER BY anzahl DESC',
      results: ['{ "ort": "Berlin", "anzahl": 286 }', '{ "ort": "Hamburg", "anzahl": 241 }', '{ "ort": "München", "anzahl": 198 }'],
      summary: '148 Zeilen', end: 'Ende, die ersten 3 von 148 Zeilen', timing: '31 ms', hits: 148,
    },
    jsonpath: {
      expression: '$.bestellungen[?(@.bezahlt == false)].nr',
      results: ['"B-24018"', '"B-24021"'],
      summary: '2 Ergebnisse', end: 'Ende, 2 Ergebnisse', timing: '4 ms', hits: 2,
    },
    suche: {
      expression: 'Leipzig',
      results: ['".bestellungen[0].kunde.stadt": "Leipzig"', '".bestellungen[1].kunde.stadt": "Leipzig"'],
      summary: '2 Fundstellen', end: 'Ende, 2 Fundstellen in Schlüsseln und Werten', timing: '2 ms', hits: 2,
    },
  };
  export const ABFRAGE_FEHLER = {
    expression: '.bestellungen.\n| select(.bezahlt | not)\n| {nr, kunde: .kunde.name, summe}',
    error: { line: 1, col: 15, message: 'Erwartet wurde ein Name nach dem Punkt, Zeile 1, Zeichen 15', suggestion: '.bestellungen[]' },
  };

  /** Pfad aus der jq-Schreibweise in Teile zerlegen (für Brotkrumen und Inspektor) */
  export function segmentsOf(path) {
    return [...path.matchAll(/\.([A-Za-z_]\w*)|\[(\d+)\]/g)].map((m) => (m[1] !== undefined ? m[1] : Number(m[2])));
  }
</script>

<script>
  import { Badge, FormatBadge, TypeBadge, HintBadge, Chip, Counter, StatusDot, Surface, Grid, Icon, FORMAT_IDS, SURFACE, TYPE_TEXT } from '@designkatalog/strukturblick';
  import {
    Card, ValueField, Meter, ShareBar, ColumnBars, Distribution, StatTile, TypeDistribution, FieldProfile, ValueMark,
    Tree, TreeRow, SelectedCard, PathCopyCard, PathValuesCard, TableView, Graph, GraphNode, DiffView, DiffList, Editor,
    EditorDiagnostics, QueryConsole, ConsoleBar, ListGroup, MediaObject, Avatar, Accordion, Collapse, Carousel, Testimonial,
    Button, ToggleButton, Segmented, SearchInput, Breadcrumb, Alert, valueAt, literal, typeOf, generalPath,
  } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer, blog } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const code = 'font-sb-mono text-sb-marke text-sb-text-3';
  const row = 'flex flex-wrap items-center gap-3';

  let chips = $state([
    { field: 'ort', label: 'Leipzig' },
    { field: 'plz', label: '04109 bis 04179' },
    { field: 'monat', label: 'November 2026' },
  ]);
  const removeChip = (field) => (chips = chips.filter((c) => c.field !== field));
  const resetChips = () =>
    (chips = [
      { field: 'ort', label: 'Leipzig' },
      { field: 'plz', label: '04109 bis 04179' },
      { field: 'monat', label: 'November 2026' },
    ]);

  // Baum und Inspektor teilen die Auswahl: die Karten zeigen, was im Baum gewählt ist
  let baumEbene = $state('3');
  let baumWahl = $state('.bestellungen[1].positionen[0].preis');
  let baumSuche = $state('');
  let aktiviert = $state('');
  const wahlTeile = $derived(segmentsOf(baumWahl));
  const wahlWert = $derived(valueAt(BESTELLUNGEN, wahlTeile));
  const wahlTyp = $derived(typeOf(wahlWert));
  const wahlText = $derived(wahlWert !== null && typeof wahlWert === 'object' ? baumWahl || '$' : literal(wahlWert));
  const krumen = $derived([{ label: '$', value: '' }, ...wahlTeile.map((t, i) => ({ label: typeof t === 'number' ? `[${t}]` : t, value: String(i) }))]);
  let pfadArt = $state('jq');
  let wertWahl = $state('');

  // Tabelle
  let tabFilter = $state('');
  let tabSpalte = $state('ort');
  let tabSortierung = $state(null);
  const sortiertText = $derived(
    tabSortierung ? `${tabSortierung.key} ${tabSortierung.dir === 'asc' ? 'aufsteigend' : 'absteigend'}` : 'nicht sortiert',
  );
  let spaltenMenue = $state('');

  // Graph
  let graphFokus = $state(['bestellungen', 1]);
  let graphTiefe = $state('2');
  let graphWahl = $state('.bestellungen[1].kunde');

  // Vergleich
  const VERGLEICH = [
    { id: 'u0', left: { text: '{' }, right: { text: '{' } },
    { id: 'u1', level: 1, left: { text: '"quelle": "Kasse Süd",' }, right: { text: '"quelle": "Kasse Süd",' } },
    { id: 'u2', level: 1, tone: 'changed', left: { text: '"stand": "2026-11-09T08:15:00+01:00",', value: '"2026-11-09T08:15:00+01:00"' }, right: { text: '"stand": "2026-11-10T08:15:00+01:00",', value: '"2026-11-10T08:15:00+01:00"' } },
    { id: 'u3', level: 1, left: { text: '"bestellungen": [' }, right: { text: '"bestellungen": [' } },
    {
      id: 'f1', level: 2, fold: '[0] B-24017, gleich',
      rows: [
        { level: 2, left: { text: '{ "nr": "B-24017", "datum": "2026-11-09", ... },' }, right: { text: '{ "nr": "B-24017", "datum": "2026-11-09", ... },' } },
      ],
    },
    { id: 'u4', level: 2, left: { text: '{ "nr": "B-24018",' }, right: { text: '{ "nr": "B-24018",' } },
    { id: 'u5', level: 3, tone: 'changed', left: { text: '"preis": 2.49,', value: '2.49' }, right: { text: '"preis": 2.59,', value: '2.59' } },
    { id: 'u6', level: 3, tone: 'removed', left: { text: '"gutschein": "HERBST",' }, right: null },
    { id: 'u7', level: 2, tone: 'added', left: null, right: { text: '{ "nr": "B-24144", "datum": "2026-11-10" }' } },
    { id: 'u8', level: 1, left: { text: ']' }, right: { text: ']' } },
    { id: 'u9', left: { text: '}' }, right: { text: '}' } },
  ];
  const UNTERSCHIEDE = [
    { id: 'u2', kind: 'changed', path: 'stand', before: '"2026-11-09T08:15:00+01:00"', after: '"2026-11-10T08:15:00+01:00"' },
    { id: 'u5', kind: 'changed', path: 'bestellungen[nr="B-24018"].positionen[0].preis', before: '2.49', after: '2.59' },
    { id: 'u6', kind: 'removed', path: 'bestellungen[nr="B-24018"].gutschein', before: '"HERBST"' },
    { id: 'u7', kind: 'added', path: 'bestellungen[127]', after: '{ "nr": "B-24144", ... }' },
  ];
  let unterschied = $state('u5');

  // Editor
  let dienste = $state(DIENSTE);
  let befunde = $state(DIENSTE_BEFUNDE);
  let schreibmarke = $state({ line: 23, col: 21 });
  function beheben(d) {
    const zeilen = dienste.split('\n');
    zeilen[d.line - 1] = zeilen[d.line - 1].replace('*gesundheitt', '*gesundheit');
    dienste = zeilen.join('\n');
    befunde = befunde.filter((b) => b !== d);
  }

  // Abfrage
  let abfrageSprache = $state('jq');
  let abfrageOffen = $state(true);
  let abfrageFehler = $state(false);
  let eingesetzt = $state('');
  const abfrage = $derived(ABFRAGEN[abfrageSprache]);
  let leisteSprache = $state('sql');
  let leisteGeoeffnet = $state(0);

  // Listen, Akkordeon, Aufklappen, Karussell
  let dokument = $state('kunden');
  let tabellenOffen = $state(['kunden']);
  let fragenOffen = $state(['f2']);
  let falteOffen = $state(false);
  let mehrOffen = $state(false);
  let folie = $state(0);
  const beitraege = blog.posts.slice(0, 5);
</script>

<Specimen id="strukturblick/badge">
  <div class="space-y-4">
    <div class={row}>
      <Badge>Objekt</Badge>
      <Badge tone="second">Vorher</Badge>
      <Badge tone="good" icon="bolt">aktuell, 12 ms</Badge>
      <Badge tone="warn">1 Warnung</Badge>
      <Badge tone="error">1 Fehler</Badge>
      <Badge tone="null">0 weg</Badge>
    </div>
    <div class={[SURFACE.field, 'flex min-h-(--sb-zeile) items-center gap-2 px-3 font-sb-mono text-sb-klein']}>
      <span class="text-sb-text-3">in Mono-Umgebung:</span><Badge tone="second">eindeutig</Badge><Badge>Befehl</Badge>
      <Badge font="sans" class="ml-auto">fest Barlow</Badge>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/format-badge">
  <div class="space-y-3">
    <div class={row}>{#each FORMAT_IDS as format (format)}<FormatBadge {format} />{/each}</div>
    <div class={row}>{#each FORMAT_IDS as format (format)}<FormatBadge {format} icon />{/each}</div>
    <Surface recipe="flat" class="flex max-w-sm min-h-(--sb-zeile) items-center gap-2 px-2 text-sb-klein font-semibold">
      <Icon name="file-code" class="text-sb-akzent sb-schein-symbol" /><span class="min-w-0 truncate">bestellungen.json</span><FormatBadge format="json" class="ml-auto" />
    </Surface>
  </div>
</Specimen>

<Specimen id="strukturblick/type-badge">
  <div class="space-y-4">
    <div class={[SURFACE.field, 'max-w-2xl py-1 font-sb-mono text-sb-klein']}>
      <div class="flex min-h-(--sb-zeile) items-center gap-2 px-2"><span class={TYPE_TEXT.objekt}>$</span><TypeBadge type="objekt" /><span class="text-sb-text-3">3 Schlüssel</span></div>
      <div class="flex min-h-(--sb-zeile) items-center gap-2 bg-sb-wechsel pr-2 pl-8"><span class={TYPE_TEXT.schluessel}>bestellungen<span class="font-normal text-sb-text-3">:</span></span><TypeBadge type="liste" /><span class="text-sb-text-3">128 Einträge, gleich aufgebaut</span></div>
    </div>
    <div class={row}>
      {#each ['objekt', 'liste', 'text', 'zahl', 'bool', 'null'] as type (type)}<TypeBadge {type} tinted swatch />{/each}
    </div>
    <p class="m-0 text-sb-marke text-sb-text-2">Oben eingelassen im Baum, darunter in Typfarbe mit Farbquadrat für Legenden.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/hint-badge">
  <div class="space-y-4">
    <div class={row}>
      <HintBadge label="Datum und Zeit" />
      <HintBadge label="eindeutig" />
      <HintBadge kind="suggestion" label="Text, sieht aus wie Zahl" title="Steht als Text, führende Null bleibt erhalten" />
      <HintBadge kind="changed" />
      <HintBadge kind="valid" />
      <HintBadge kind="stale" />
      <HintBadge kind="problem" label="2 Fehler" />
      <HintBadge kind="target" />
    </div>
    <div class={[SURFACE.field, 'max-w-3xl py-1 font-sb-mono text-sb-klein']}>
      <div class="flex min-h-(--sb-zeile) items-center gap-2 px-2"><span class={TYPE_TEXT.schluessel}>stand<span class="font-normal text-sb-text-3">:</span></span><span class={TYPE_TEXT.text}>"2026-11-10T08:15:00+01:00"</span><HintBadge label="Datum und Zeit" class="ml-auto" /></div>
      <div class="flex min-h-(--sb-zeile) items-center gap-2 bg-sb-wechsel px-2"><span class={TYPE_TEXT.schluessel}>plz<span class="font-normal text-sb-text-3">:</span></span><span class={TYPE_TEXT.text}>"04109"</span><HintBadge kind="suggestion" label="Text, sieht aus wie Zahl" title="Steht als Text, führende Null bleibt erhalten" class="ml-auto" /></div>
      <div class="flex min-h-(--sb-zeile) items-center gap-2 bg-sb-gewaehlt px-2"><span class={TYPE_TEXT.schluessel}>preis<span class="font-normal text-sb-text-3">:</span></span><span class={TYPE_TEXT.zahl}>2.59</span><HintBadge kind="changed" class="ml-auto" /></div>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/chip">
  <div class="space-y-4">
    <div class="flex min-h-(--sb-knopf-hoehe) flex-wrap items-center gap-2">
      {#each chips as chip (chip.field)}<Chip field={chip.field} label={chip.label} onremove={() => removeChip(chip.field)} />{/each}
      {#if !chips.length}<span class="text-sb-klein text-sb-text-3">Keine Filter gesetzt.</span>{/if}
      <button type="button" class="border-0 bg-transparent p-0 text-sb-klein font-semibold text-sb-akzent hover:underline sb-fokus" onclick={resetChips}>Zurücksetzen</button>
    </div>
    <div class={row}>
      <Chip label="nur gültige Zeilen" icon="filter" />
      <Chip size="lg" field="ort" label="Leipzig" onremove={() => {}} />
      <Chip size="lg" label="Bezahlt" />
    </div>
    <p class="m-0 text-sb-marke text-sb-text-2">Gewählt: {chips.length ? chips.map((c) => c.label).join(', ') : 'kein Filter'}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/counter">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={3}>
    <Surface class="flex h-full flex-col p-2">
      {#each [['folder', 'Kundenimport', 12], ['folder', 'Schnittstellen', 7], ['scroll', 'Shopexport säubern', 5]] as [icon, name, count] (name)}
        <div class="flex min-h-(--sb-zeile) items-center gap-2 px-2 text-sb-text-2">
          <Icon name={icon} fixed class="text-sb-text-3" /><span class="min-w-0 truncate">{name}</span><Counter value={count} class="ml-auto" />
        </div>
      {/each}
    </Surface>
    <Surface class="flex h-full flex-col p-3">
      <span class="flex items-center gap-2 sb-etikett">Alle Werte dieses Pfads<Counter value={342} tone="strong" class="ml-auto" /></span>
      <span class="mt-2 flex items-center gap-2 text-sb-klein">Zeilen gesamt <Counter value={2318} tone="accent" class="ml-auto" /></span>
    </Surface>
    <Surface class="flex h-full flex-col gap-1 p-3">
      <code class={code}>tone="muted" · "strong" · "accent"</code>
      <span class="flex gap-4"><Counter value={14} /><Counter value={14} tone="strong" /><Counter value={14} tone="accent" /></span>
      <span class="text-sb-marke text-sb-text-2">Tausender mit Punkt: <Counter value={128400} /></span>
    </Surface>
  </Grid>
</Specimen>

<Specimen id="strukturblick/status-dot">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-6 text-sb-klein">
      <span class="flex items-center gap-2"><StatusDot label="Leitstelle bereit" />bereit</span>
      <span class="flex items-center gap-2"><StatusDot tone="warn" label="Wird abgelegt" />arbeitet</span>
      <span class="flex items-center gap-2"><StatusDot tone="error" label="Nicht erreichbar" />gestört</span>
      <span class="flex items-center gap-2"><StatusDot tone="idle" label="Nicht geladen" />ruhig</span>
      <span class="flex items-center gap-2"><StatusDot tone="warn" plain label="Wird gerade abgelegt" />klein ohne Schein</span>
    </div>
    <div class="flex min-h-(--sb-fuss-hoehe) max-w-2xl items-center gap-4 bg-sb-leiste px-3 text-sb-marke text-sb-text-2 sb-erhaben-flach">
      <span class="flex items-center gap-2"><StatusDot />Abgelegt vor 3 s</span>
      <span class="flex items-center gap-2"><StatusDot />Leitstelle</span>
      <span class="ml-auto font-sb-mono">0.1.0</span>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/card">
  <Grid cols={{ base: 1, '@3xl': 2, '@5xl': 4 }} gap={3}>
    <Card title="Gewählt">
      {#snippet aside()}<Badge>Zahl</Badge>{/snippet}
      <ValueField>2.59</ValueField>
      <p class="mt-3 mb-0 text-sb-klein text-sb-text-2">Karte des Inspektors: Etikett als Titel, rechts ein Abzeichen.</p>
    </Card>
    <Card title="Das Raster im Kopf" icon="table-cells">
      {#snippet cover()}<Bild bild={bildFuer('b2')} />{/snippet}
      <p class="m-0 text-sb-klein text-sb-text-2">Mit Titelbild in einer Mulde über dem Titel.</p>
      {#snippet footer()}<Button size="sm" icon="book-open">Lesen</Button>{/snippet}
    </Card>
    <Card title="Ablage" icon="folder" href="#el-strukturblick-card">
      {#snippet aside()}<Counter value={12} />{/snippet}
      <p class="m-0 text-sb-klein text-sb-text-2">Ganze Karte als Verweis, Hover auf der Zweitfläche.</p>
      {#snippet footer()}<span class="text-sb-marke text-sb-text-3">zuletzt vor 3 s</span>{/snippet}
    </Card>
    <Card title="Gewählter Typ" selected>
      {#snippet aside()}<Badge tone="second">Objekt</Badge>{/snippet}
      <p class="m-0 text-sb-klein text-sb-text-2">Gewählt mit Akzentrahmen und Lichthof.</p>
    </Card>
  </Grid>
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={3} class="mt-3">
    <Card title="Arbeitsplatz" titleSize="titel" icon="sitemap" href="#el-strukturblick-card">
      <p class="m-0 text-sb-klein text-sb-text-2">Galeriekarte: Titel in Titelgröße mit Akzentsymbol, ganze Karte als Verweis.</p>
    </Card>
    <Card title="Tabelle" titleSize="titel" icon="table" href="#el-strukturblick-card">
      <p class="m-0 text-sb-klein text-sb-text-2">Profilköpfe, Filter und gewählte Spalte.</p>
    </Card>
    <Card title="Abfrage" titleSize="titel" icon="terminal" href="#el-strukturblick-card">
      <p class="m-0 text-sb-klein text-sb-text-2">jq, SQL, JSONPath und Suche mit Treffern im Baum, Ergebnis beim Tippen.</p>
    </Card>
  </Grid>
</Specimen>

<Specimen id="strukturblick/value-field">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={3}>
    <ValueField>2.59</ValueField>
    <ValueField size="klein">.bestellungen[1].positionen[0].preis</ValueField>
    <ValueField code label="Ausschnitt">{`{ "op": "replace",
  "path": "/stand",
  "value": "2026-11-10T08:15:00+01:00" }`}</ValueField>
  </Grid>
</Specimen>

<Specimen id="strukturblick/meter">
  <div class="grid max-w-xl gap-4 text-sb-klein">
    {#each [['xs', '6 px, Verteilung', 82, 'accent'], ['sm', '8 px, Ergebnis', 61, 'accent'], ['md', '10 px, Vorschau', 45, 'error'], ['lg', '14 px, Belegung', 30, 'liste']] as [size, name, value, tone] (size)}
      <div class="grid grid-cols-[10rem_minmax(0,1fr)_3rem] items-center gap-3">
        <span class="text-sb-text-2">{name}</span><Meter {value} size={size} {tone} label={name} /><span class="text-right font-sb-mono">{value} %</span>
      </div>
    {/each}
    <div class="grid grid-cols-[10rem_minmax(0,1fr)_3rem] items-center gap-3">
      <span class="text-sb-text-2">außerhalb der Auswahl</span><Meter value={64} tone="muted" /><span class="text-right font-sb-mono">64 %</span>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/share-bar">
  <div class="grid max-w-2xl gap-4 text-sb-klein">
    <div>
      <p class="m-0 mb-1 text-sb-text-2">Profilbalken im Spaltenkopf (häufigste Werte, leer im Warnton)</p>
      <ShareBar parts={[{ value: 6, label: '04109', tone: 'accent' }, { value: 5, label: '04155', tone: 'second' }, { value: 4, label: '04177', tone: 'liste' }, { value: 4, label: '01067', tone: 'text' }, { value: 1, label: 'leer', tone: 'warn' }]} total={40} />
    </div>
    <div>
      <p class="m-0 mb-1 text-sb-text-2">Typband der Statistik</p>
      <ShareBar variant="types" parts={[{ value: 599, label: 'Objekt', tone: 'objekt' }, { value: 129, label: 'Liste', tone: 'liste' }, { value: 1007, label: 'Text', tone: 'text' }, { value: 684, label: 'Zahl', tone: 'zahl' }]} />
    </div>
    <div>
      <p class="m-0 mb-1 text-sb-text-2">Belegung der Ablage: Dokumente, Verlauf, Papierkorb von 2 GB</p>
      <ShareBar variant="usage" total={2048} parts={[{ value: 610, label: 'Dokumente', tone: 'accent' }, { value: 240, label: 'Verlauf', tone: 'liste' }, { value: 90, label: 'Papierkorb', tone: 'zahl' }]} />
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/column-bars">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={6}>
    <div class="text-sb-klein">
      <p class="m-0 mb-1 text-sb-text-2">Spaltenkopf: Werte über den Bereich</p>
      <ColumnBars values={[3, 8, 14, 20, 16, 11, 7, 4, 2, 1, 1]} label="Verteilung von umsatz" class="max-w-xs" />
    </div>
    <div class="text-sb-klein">
      <p class="m-0 mb-1 text-sb-text-2">Facette Datum: September bis November gewählt</p>
      <ColumnBars
        size="lg"
        values={[12, 18, 9, 22, 30, 26, 19, 34, 41, 38, 45, 20]}
        labels={['Dezember', 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November']}
        active={[9, 11]}
        label="Bestellungen je Monat"
      />
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/distribution">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    <Card title="Häufigste">
      {#snippet aside()}<span class="font-sb-mono text-sb-gross font-semibold text-sb-text-1">von 2.318</span>{/snippet}
      <Distribution items={[{ label: 'Berlin', count: 286 }, { label: 'Hamburg', count: 241 }, { label: 'München', count: 198 }, { label: 'Köln', count: 176 }, { label: 'Leipzig', count: 52 }]} more="und 143 weitere Werte" />
    </Card>
    <Card title="Wählbar">
      <Distribution
        mono
        items={[{ label: '2.49', count: 41 }, { label: '3.80', count: 33 }, { label: '6.90', count: 18 }]}
        selected={wertWahl}
        onselect={(item) => (wertWahl = wertWahl === item.label ? '' : item.label)}
      />
      <p class="mt-3 mb-0 text-sb-marke text-sb-text-2">Gewählt: {wertWahl || 'kein Wert'}</p>
    </Card>
  </Grid>
</Specimen>

<Specimen id="strukturblick/stat">
  <Grid cols={{ base: 2, '@3xl': 3, '@6xl': 6 }} gap={3}>
    <StatTile value={2621} label="Knoten" />
    <StatTile value={5} label="Tiefe" />
    <StatTile value={412} unit="KB" label="Größe" />
    <StatTile value={599} type="objekt" label="Objekte" />
    <StatTile value={129} type="liste" label="Listen" />
    <StatTile value={1007} type="text" label="Texte" />
  </Grid>
  <Grid cols={{ base: 2, '@3xl': 3 }} gap={3} class="mt-3">
    <StatTile value={141} tone="good" label="Zeilen bleiben" />
    <StatTile value={3} tone="error" label="Zeilen fallen weg" />
    <StatTile value="12 ms" label="Laufzeit" />
  </Grid>
</Specimen>

<Specimen id="strukturblick/type-distribution">
  <Card title="Typverteilung">
    {#snippet aside()}<span class="text-sb-klein">2.621 Werte</span>{/snippet}
    <TypeDistribution counts={{ objekt: 599, liste: 129, text: 1007, zahl: 684, bool: 128, null: 74 }} />
  </Card>
</Specimen>

<Specimen id="strukturblick/field-profile">
  <Card title="Feld-Profil" class="p-0 [&>h3]:px-3 [&>h3]:pt-3">
    {#snippet aside()}<span class="font-sb-mono text-sb-klein">.bestellungen[], 128 Einträge</span>{/snippet}
    <FieldProfile
      bind:selected={wertWahl}
      fields={[
        { id: 'nr', name: 'nr', type: 'text', count: 128, distinct: 128, length: '7', range: 'B-24017 bis B-24144' },
        { id: 'datum', name: 'datum', type: 'text', count: 128, distinct: 41, length: '10', range: '2026-09-14 bis 2026-11-10' },
        { id: 'kunde.plz', prefix: 'kunde.', name: 'plz', type: 'text', count: 128, distinct: 54, length: '5', range: '01067 bis 99084', empty: 8 },
        { id: 'positionen', name: 'positionen', type: 'liste', count: 128, range: '1 bis 6 Einträge' },
        { id: 'preis', prefix: 'positionen[].', name: 'preis', type: 'zahl', count: 342, distinct: 58, range: '0.89 bis 39.90' },
        { id: 'bezahlt', name: 'bezahlt', type: 'bool', count: 128, distinct: 2 },
      ]}
    />
  </Card>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: {wertWahl || 'kein Feld'}</p>
</Specimen>

<Specimen id="strukturblick/value-mark">
  <div class="space-y-3 text-sb-klein">
    <div class="flex flex-wrap items-center gap-3">
      <ValueMark value="Leipzig" /><ValueMark value="Leipzig " trailingSpace />
      <span class="flex items-center gap-2"><ValueMark variant="before" value="2.49" /><Icon name="arrow-right" class="text-sb-marke text-sb-text-3" /><ValueMark variant="after" value="2.59" /></span>
    </div>
    <div class="flex flex-wrap items-center gap-1">
      <ValueMark variant="setting" label="Länge" value="5" /><ValueMark variant="setting" label="von" value={10000} /><ValueMark variant="setting" label="Muster" value="K-#####" />
    </div>
    <div class="flex flex-wrap items-center gap-1">
      <ValueMark variant="variant" value="Leipzig" count={52} /><ValueMark variant="variant" value="leipzig" count={48} /><ValueMark variant="variant" value="Lpz." count={39} />
      <ValueMark variant="variant" value="Leipzig " count={41} trailingSpace />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <ValueMark variant="old" value="Lpz." /><ValueMark variant="lost" value="04109 a" title="Geht beim Umwandeln verloren" />
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/tree">
  <Tree
    data={BESTELLUNGEN}
    label="bestellungen.json"
    bind:level={baumEbene}
    bind:selected={baumWahl}
    query={baumSuche}
    hints={HINWEISE}
    onastable={(path) => (aktiviert = `Als Tabelle: ${path}`)}
    onactivate={(path) => (aktiviert = `Bearbeiten: ${path}`)}
    class="h-[34rem] sb-lichtkante"
  >
    {#snippet tools()}
      <Breadcrumb items={krumen} onselect={(_, i) => (baumWahl = i === 0 ? '.' : krumen[i] && segmentsOf(baumWahl).slice(0, i).reduce((p, t) => p + (typeof t === 'number' ? `[${t}]` : `.${t}`), ''))} class="min-w-0 flex-1" />
      <SearchInput bind:value={baumSuche} label="Im Baum suchen" placeholder="Im Baum suchen" class="w-[11.875rem]" />
    {/snippet}
  </Tree>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">
    Gewählt: <span class="font-sb-mono">{baumWahl === '.' ? '$' : baumWahl || 'nichts'}</span>, Ebenen: {baumEbene === 'all' ? 'Alle' : baumEbene}{aktiviert ? `, zuletzt ${aktiviert}` : ''}.
    Suche etwa nach <span class="font-sb-mono">Leipzig</span>.
  </p>
</Specimen>

<Specimen id="strukturblick/tree-row">
  <div class="max-w-3xl bg-sb-panel py-2 font-sb-mono text-sb-klein sb-lichtkante" role="tree" aria-label="Zustände der Baumzeile">
    <TreeRow root type="objekt" container open info="3 Schlüssel" />
    <TreeRow depth={1} label="stand" type="text" value={'"2026-11-10T08:15:00+01:00"'} aside={muster1} />
    <TreeRow depth={1} label="bestellungen" type="liste" container open info="128 Einträge, gleich aufgebaut" />
    <TreeRow depth={2} label={0} type="objekt" container info={'nr "B-24017", datum "2026-11-09", 2 positionen'} />
    <TreeRow depth={2} label={1} type="objekt" container open match info="6 Schlüssel" aside={treffer1} />
    <TreeRow depth={3} label="nr" type="text" value={'"B-24018"'} match query="B-24" />
    <TreeRow depth={3} label="preis" type="zahl" value="2.59" selected aside={geaendert} />
    <TreeRow depth={3} label="bezahlt" type="bool" value="false" />
    <TreeRow depth={3} label="gutschein" type="null" value="null" />
  </div>
  {#snippet muster1()}<HintBadge label="Datum und Zeit" />{/snippet}
  {#snippet treffer1()}<HintBadge label="Treffer 1" />{/snippet}
  {#snippet geaendert()}<HintBadge kind="changed" />{/snippet}
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Ruhe, Zebra, Treffer mit markierter Fundstelle, gewählt (Creme, im Dunkel weicher Akzent), alle Typfarben.</p>
</Specimen>

<Specimen id="strukturblick/selected-card">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    <SelectedCard
      type={wahlTyp}
      value={wahlText}
      pairs={[
        { term: 'Pfad', value: baumWahl === '.' ? '$' : baumWahl, mono: true },
        { term: 'Vorher', value: '2.49', note: '(vor 1 Minute)', mono: true },
      ]}
    />
    <SelectedCard
      title="Gewählter Unterschied"
      badge={{ label: 'geändert', tone: 'warn' }}
      size="klein"
      value={'bestellungen[nr="B-24018"].positionen[0].preis'}
      pairs={[{ term: 'Zeiger', value: '/bestellungen/1/positionen/0/preis', mono: true }, { term: 'Typ', value: 'Zahl' }]}
    >
      {#snippet actions()}<Button icon="rotate-left">Vorher-Wert übernehmen</Button><Button icon="sitemap">Im Baum zeigen</Button>{/snippet}
    </SelectedCard>
  </Grid>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Die linke Karte folgt der Auswahl im Baum.</p>
</Specimen>

<Specimen id="strukturblick/path-copy-card">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    <PathCopyCard segments={wahlTeile} bind:format={pfadArt} formats={['jq', 'jsonpath', 'pointer', 'php', 'python', 'typescript']} />
    <PathCopyCard segments={['bestellungen', 1, 'positionen', 0, 'preis']} />
  </Grid>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: {({ jq: 'jq', jsonpath: 'JSONPath', pointer: 'Zeiger', php: 'PHP', python: 'Python', typescript: 'TypeScript' })[pfadArt]}</p>
</Specimen>

<Specimen id="strukturblick/path-values-card">
  <div class="max-w-[21.25rem]">
    <PathValuesCard
      total={342}
      path={generalPath(['bestellungen', 0, 'positionen', 0, 'preis'])}
      pairs={[{ term: 'Spanne', value: '0.89 bis 39.90', mono: true }, { term: 'Fehlt', value: '0', mono: true }, { term: 'Typen', value: 'immer Zahl' }]}
      values={[{ label: '2.49', count: 41 }, { label: '3.80', count: 33 }, { label: '6.90', count: 18 }]}
      onaction={() => (aktiviert = 'Als Facette: preis')}
    />
  </div>
</Specimen>

<Specimen id="strukturblick/table-view">
  <div class="flex flex-col sb-lichtkante">
    <div class="flex flex-wrap items-center gap-2 bg-sb-panel-2 px-3 py-2 sb-linie-unten">
      <SearchInput bind:value={tabFilter} label="Zeilen filtern" placeholder="Zeilen filtern" class="w-[18rem]" />
      <Button icon="table-columns" count="5/5">Spalten</Button>
      <span class="ml-auto flex flex-wrap items-center gap-2">
        <Badge tone="second">Semikolon, Kopfzeile</Badge>
        <Button icon="clone">Duplikate prüfen{#snippet after()}<Badge tone="warn">3</Badge>{/snippet}</Button>
      </span>
    </div>
    <TableView
      columns={KUNDEN_SPALTEN}
      rows={KUNDEN}
      total={2318}
      filter={tabFilter}
      bind:selectedColumn={tabSpalte}
      bind:sort={tabSortierung}
      changed={{ '2:ort': 'Leipzig' }}
      onmenu={(col) => (spaltenMenue = col.label)}
      onclearfilter={() => (tabFilter = '')}
      label="kunden.csv"
      class="max-h-[30rem]"
    />
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">
    Gewählt: Spalte {tabSpalte}, {sortiertText}{spaltenMenue ? `, Menü der Spalte ${spaltenMenue}` : ''}. Filter etwa mit <span class="font-sb-mono">leipzig</span> oder <span class="font-sb-mono">xyz</span> (keine Treffer).
  </p>
</Specimen>

<Specimen id="strukturblick/graph">
  <div class="flex flex-col sb-lichtkante">
    <div class="flex flex-wrap items-center gap-3 bg-sb-panel-2 px-3 py-2 sb-linie-unten">
      <span class="font-sb-mono text-sb-klein text-sb-akzent">{graphFokus.length ? graphFokus.map((t) => (typeof t === 'number' ? `[${t}]` : t)).join(' › ') : '$'}</span>
      <span class="ml-auto flex items-center gap-2 text-sb-klein text-sb-text-3">Tiefe
        <Segmented options={[{ value: '1', label: '1', mono: true }, { value: '2', label: '2', mono: true }, { value: '3', label: '3', mono: true }]} bind:value={graphTiefe} label="Tiefe des Graphs" />
      </span>
    </div>
    <Alert tone="highlight">Ausschnitt um den Fokus, Fokus verschieben per Klick</Alert>
    <Graph data={BESTELLUNGEN} bind:focus={graphFokus} depth={Number(graphTiefe)} bind:selected={graphWahl} class="h-[34rem]" />
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: <span class="font-sb-mono">{graphWahl || '$'}</span></p>
</Specimen>

<Specimen id="strukturblick/graph-node">
  <div class="flex flex-wrap items-start gap-4">
    <GraphNode label="bestellungen" type="liste" info="128 Einträge" state="context" />
    <GraphNode label="[1]" type="objekt" value={'"B-24018"'} valueType="text" info="6 Schlüssel" state="focus" />
    <GraphNode label="kunde" type="objekt" info="3 Schlüssel" state="selected" />
    <GraphNode label="nr" type="text" value={'"B-24018"'} />
    <GraphNode label="positionen" type="liste" info="3 Einträge" more />
    <GraphNode label="preis" type="zahl" value="2.59" />
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Kontext, Fokus, gewählt, Ruhe mit Wert, mehr darunter, Zahl.</p>
</Specimen>

<Specimen id="strukturblick/diff-view">
  <DiffView
    before={{ name: 'bestellungen-vortag.json', note: '127 Bestellungen' }}
    after={{ name: 'bestellungen.json', note: 'Stand 14, 128 Bestellungen' }}
    rows={VERGLEICH}
    marked={unterschied}
    class="max-h-[28rem]"
  />
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Die Falte [0] klappt per Klick auf; das Sprungziel folgt der Unterschiedsliste.</p>
</Specimen>

<Specimen id="strukturblick/diff-list">
  <div class="max-w-[24rem]">
    <DiffList entries={UNTERSCHIEDE} bind:selected={unterschied} class="max-h-[26rem]">
      {#snippet footer()}bestellungen über <span class="font-sb-mono">nr</span> gepaart: 127 Paare, 1 nur jetzt{/snippet}
    </DiffList>
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: {UNTERSCHIEDE.find((u) => u.id === unterschied)?.path}</p>
</Specimen>

<Specimen id="strukturblick/editor">
  <Editor
    text={dienste}
    lang="yaml"
    label="dienste.yaml"
    diagnostics={befunde}
    bind:cursor={schreibmarke}
    folded={[24]}
    onfix={beheben}
    class="h-[36rem] sb-lichtkante"
  />
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">
    Schreibmarke: Zeile {schreibmarke.line}, Spalte {schreibmarke.col}. Zeile 24 ist zugeklappt; "In *gesundheit ändern" behebt den Fehler.
  </p>
</Specimen>

<Specimen id="strukturblick/editor-diagnostics">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <EditorDiagnostics diagnostics={DIENSTE_BEFUNDE} cursor={{ line: 23, col: 21 }} class="sb-lichtkante" />
    <EditorDiagnostics diagnostics={[]} cursor={{ line: 1, col: 1 }} class="sb-lichtkante" />
  </Grid>
</Specimen>

<Specimen id="strukturblick/query-console">
  <div class="mb-3 flex flex-wrap items-center gap-3">
    <ToggleButton bind:pressed={abfrageFehler} icon="circle-exclamation">Fehler im Ausdruck zeigen</ToggleButton>
    {#if eingesetzt}<span class="text-sb-marke text-sb-text-2">Eingesetzt: <span class="font-sb-mono">{eingesetzt}</span></span>{/if}
  </div>
  {#if abfrageOffen}
    <QueryConsole
      bind:lang={abfrageSprache}
      source="bestellungen.json"
      expression={abfrageFehler && abfrageSprache === 'jq' ? ABFRAGE_FEHLER.expression : abfrage.expression}
      error={abfrageFehler && abfrageSprache === 'jq' ? ABFRAGE_FEHLER.error : null}
      results={abfrage.results}
      timing={abfrage.timing}
      summary={abfrage.summary}
      end={abfrage.end}
      oncollapse={() => (abfrageOffen = false)}
      onhistory={() => {}}
      oncopy={() => {}}
      onapply={(text) => ((eingesetzt = text), (abfrageFehler = false))}
      class="h-[28rem] sb-lichtkante"
    >
      {#snippet actions()}
        <Button icon="file-circle-plus">Als neues Dokument</Button><Button icon="table">Als Tabelle</Button>
        <Button icon="bookmark">In den Verlauf</Button><Button icon="scroll">Speichern als Rezeptschritt</Button>
      {/snippet}
    </QueryConsole>
  {:else}
    <ConsoleBar bind:lang={abfrageSprache} expression={abfrage.expression.replace(/\n/g, ' ')} hits={abfrage.hits} onopen={() => (abfrageOffen = true)} />
  {/if}
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Sprache: {({ jq: 'jq', sql: 'SQL', jsonpath: 'JSONPath', suche: 'Suche' })[abfrageSprache]}, {abfrageOffen ? 'aufgeklappt' : 'eingeklappt'}.</p>
  <p class="mt-4 mb-2 text-sb-marke text-sb-text-2">Schmal und nur zur Anzeige: Kopf bricht um, ohne Tastenhilfe (hint false)</p>
  <QueryConsole
    lang="jq"
    source="bestellungen.json"
    expression={abfrage.expression}
    results={abfrage.results.slice(0, 1)}
    timing={abfrage.timing}
    onhistory={() => {}}
    hint={false}
    class="h-[30rem] w-[22rem] max-w-full sb-lichtkante"
  />
</Specimen>

<Specimen id="strukturblick/console-bar">
  <ConsoleBar bind:lang={leisteSprache} expression={ABFRAGEN[leisteSprache].expression.replace(/\n/g, ' ')} hits={ABFRAGEN[leisteSprache].hits} onopen={() => (leisteGeoeffnet += 1)} />
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">
    Sprache: {({ jq: 'jq', sql: 'SQL', jsonpath: 'JSONPath', suche: 'Suche' })[leisteSprache]}{leisteGeoeffnet ? `, Öffnen ${leisteGeoeffnet}-mal gedrückt` : ''}.
  </p>
</Specimen>

<Specimen id="strukturblick/list-group">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    <Card title="Dokumente" class="p-0 [&>h3]:px-3 [&>h3]:pt-3">
      <ListGroup
        label="Dokumente"
        bind:selected={dokument}
        onselect={() => {}}
        items={[
          { id: 'bestellungen', label: 'bestellungen.json', meta: '412 KB, Stand 14', icon: 'file-code' },
          { id: 'kunden', label: 'kunden.csv', meta: '186 KB, 2.318 Zeilen', icon: 'table' },
          { id: 'dienste', label: 'dienste.yaml', meta: '6 KB, 1 Fehler', icon: 'file-lines' },
          { id: 'alt', label: 'export-2025.ndjson', meta: 'im Papierkorb', icon: 'file-lines', disabled: true },
        ]}
      >
        {#snippet aside(item)}<FormatBadge format={{ bestellungen: 'json', kunden: 'csv', dienste: 'yaml', alt: 'ndjson' }[item.id]} />{/snippet}
      </ListGroup>
    </Card>
    <Card title="Zuletzt gefragt" class="p-0 [&>h3]:px-3 [&>h3]:pt-3">
      <ListGroup
        items={[
          { id: 'f1', label: 'Unbezahlte Bestellungen je Kunde', meta: 'vor 4 Minuten', href: '#el-strukturblick-list-group' },
          { id: 'f2', label: 'PLZ auf fünf Stellen bringen', meta: 'gestern', href: '#el-strukturblick-list-group' },
          { id: 'f3', label: 'Doppelte Kundennummern finden', meta: '12.11.', href: '#el-strukturblick-list-group' },
        ]}
      />
    </Card>
    <Card title="Schmal, gekürzt" class="max-w-[15rem] p-0 [&>h3]:px-3 [&>h3]:pt-3">
      <ListGroup items={[{ id: 'k1', label: 'Kundennummern zusammenführen', meta: 'kunden.csv, 3 doppelte Einträge', icon: 'users' }]} />
    </Card>
    <Card title="Schmal, mit wrap" class="max-w-[15rem] p-0 [&>h3]:px-3 [&>h3]:pt-3">
      <ListGroup wrap items={[{ id: 'k1', label: 'Kundennummern zusammenführen', meta: 'kunden.csv, 3 doppelte Einträge', icon: 'users' }]} />
    </Card>
  </Grid>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: {({ bestellungen: 'bestellungen.json', kunden: 'kunden.csv', dienste: 'dienste.yaml' })[dokument]}</p>
</Specimen>

<Specimen id="strukturblick/media-object">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    <div class="grid gap-2">
      <MediaObject icon="fingerprint" title="Eindeutige Kennung" text="nr ist in allen 128 Einträgen verschieden und folgt dem Muster B-#####.">
        {#snippet aside()}<HintBadge label="eindeutig" />{/snippet}
      </MediaObject>
      <MediaObject icon="calendar" title="Datum" text="datum steht überall im Format JJJJ-MM-TT." href="#el-strukturblick-media-object">
        {#snippet aside()}<HintBadge label="Datum" />{/snippet}
      </MediaObject>
      <MediaObject icon="hashtag" title="Zahlen als Text" text="kunde.plz sind Ziffern mit führender Null; als Zahl ginge die Null verloren.">
        {#snippet aside()}<HintBadge kind="suggestion" label="Vorschlag" />{/snippet}
      </MediaObject>
    </div>
    <div class="bg-sb-panel sb-lichtkante">
      <MediaObject variant="plain" title="bestellungen.json" text="412 KB, vor 3 s abgelegt" href="#el-strukturblick-media-object">
        {#snippet lead()}<Icon name="file-code" class="text-sb-text-3" />{/snippet}
        {#snippet aside()}<Icon name="chevron-right" class="text-sb-text-3" />{/snippet}
      </MediaObject>
      <MediaObject variant="plain" title="Verteiler" text="Dienst im Netz, bereit">
        {#snippet lead()}<Avatar label="Verteiler" icon="server" size="sm" />{/snippet}
        {#snippet aside()}<StatusDot label="bereit" />{/snippet}
      </MediaObject>
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/avatar">
  <div class="flex flex-wrap items-end gap-6">
    {#each [['sm', 'klein'], ['md', 'Standard'], ['lg', 'Telefon']] as [size, name] (size)}
      <span class="flex flex-col items-center gap-2 text-sb-marke text-sb-text-2"><Avatar label="Lena Vogt" {size} />{name}</span>
    {/each}
    <span class="flex flex-col items-center gap-2 text-sb-marke text-sb-text-2"><Avatar label="Ablage" icon="hard-drive" />Gerät</span>
    <span class="flex flex-col items-center gap-2 text-sb-marke text-sb-text-2"><Avatar label="Verteiler" icon="server" />Dienst</span>
    <span class="flex flex-col items-center gap-2 text-sb-marke text-sb-text-2"><Avatar label="Kasse Süd" initials="KS" size="lg" />Kürzel</span>
  </div>
</Specimen>

<Specimen id="strukturblick/accordion">
  <div class="max-w-xl">
    <Accordion
      bind:open={tabellenOffen}
      items={[
        { id: 'kunden', title: 'kunden', note: '= kunden.csv', aside: '2.318', mono: true, icon: 'table' },
        { id: 'bestellungen', title: 'bestellungen', note: '= bestellungen.json', aside: '128', mono: true, icon: 'table' },
        { id: 'positionen', title: 'positionen', note: 'aus bestellungen[].positionen', aside: '342', mono: true, icon: 'table' },
        { id: 'leer', title: 'archiv', note: 'nicht geladen', mono: true, icon: 'table', disabled: true },
      ]}
    >
      {#snippet panel(item)}
        {#each { kunden: [['kundennr', 'Text', 'eindeutig'], ['name', 'Text', ''], ['ort', 'Text', '148 Werte']], bestellungen: [['nr', 'Text', 'eindeutig'], ['datum', 'Text', 'Datum']], positionen: [['artikel', 'Text', ''], ['preis', 'Zahl', '']] }[item.id] ?? [] as [name, typ, mark] (name)}
          <div class="flex min-h-[calc(var(--sb-zeile)-0.25rem)] items-center gap-2 pr-2 pl-[calc(0.5rem+22px)] whitespace-nowrap hover:bg-sb-akzent-weich">
            <span class="font-sb-mono text-sb-text-1">{name}</span><span class="text-sb-marke text-sb-text-3">{typ}</span>
            {#if mark}<HintBadge label={mark} class="ml-auto" />{/if}
          </div>
        {/each}
        {#if item.id === 'positionen'}<p class="m-0 py-1 pr-2 pl-[calc(0.5rem+22px)] text-sb-marke text-sb-text-3">Entfaltete Liste, je Position eine Zeile.</p>{/if}
      {/snippet}
    </Accordion>
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Offen: {tabellenOffen.length ? tabellenOffen.join(', ') : 'keine'}</p>
  <div class="mt-4 max-w-2xl">
    <Accordion
      size="gross"
      multiple={false}
      bind:open={fragenOffen}
      items={[
        { id: 'f1', title: 'Wo liegen meine Dokumente?' },
        { id: 'f2', title: 'Kann ich eine Änderung zurücknehmen?' },
        { id: 'f3', title: 'Was geschieht mit Werten, die nicht lesbar sind?' },
      ]}
    >
      {#snippet panel(item)}
        <p class="m-0 px-3 py-2 text-sb-klein text-sb-text-2">
          {({ f1: 'In der Ablage auf dem eigenen Gerät; ohne Server bleibt alles im Browser.', f2: 'Ja, jede Änderung steht im Verlauf und lässt sich mit Rückgängig zurücknehmen.', f3: 'Sie bleiben unverändert stehen und erscheinen als Befund mit Zeile und Spalte.' })[item.id]}
        </p>
      {/snippet}
    </Accordion>
    <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Köpfe in Grundschrift 600 (Häufige Fragen), nur eine offen: {fragenOffen[0] ?? 'keine'}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/collapse">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={6}>
    <div class="self-start bg-sb-panel sb-lichtkante">
      <Collapse bind:open={falteOffen} mono="[0]" label="B-24017, gleich" labelOpen="B-24017, gleich, aufgeklappt">
        <div class="px-3 py-2 font-sb-mono text-sb-klein">
          <div><span class="text-sb-typ-schluessel">"nr"</span>: <span class="text-sb-typ-text">"B-24017"</span>,</div>
          <div><span class="text-sb-typ-schluessel">"datum"</span>: <span class="text-sb-typ-text">"2026-11-09"</span></div>
        </div>
      </Collapse>
    </div>
    <div class="text-sb-klein">
      <p class="m-0 mb-2">Leipzig, leipzig, Lpz. und zwei weitere Schreibweisen.</p>
      <Collapse variant="more" bind:open={mehrOffen} label="Alle 5 zeigen" labelOpen="Weniger zeigen">
        <div class="flex flex-wrap gap-1"><ValueMark variant="variant" value="Leipzig " count={41} trailingSpace /><ValueMark variant="variant" value="LEIPZIG" count={3} /></div>
      </Collapse>
    </div>
  </Grid>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Falte {falteOffen ? 'offen' : 'zu'}, Mehr {mehrOffen ? 'offen' : 'zu'}.</p>
</Specimen>

<Specimen id="strukturblick/carousel">
  <Carousel items={beitraege} label="Beiträge" noun="Beitrag" bind:index={folie} per={3}>
    {#snippet slide(post)}
      <Card title={post.title} ratio="photo">
        {#snippet cover()}<Bild bild={bildFuer(post.id)} />{/snippet}
        <p class="m-0 text-sb-klein text-sb-text-2">{post.teaser}</p>
        {#snippet footer()}<span class="font-sb-mono text-sb-marke text-sb-text-3">{post.minutes} Minuten</span>{/snippet}
      </Card>
    {/snippet}
  </Carousel>
</Specimen>

<Specimen id="strukturblick/testimonial">
  <Grid min={20} gap={3}>
    <Testimonial quote="Die doppelten Kundennummern waren in zwei Minuten gefunden und bereinigt." initials="LV" role="Buchhaltung" note="arbeitet mit kunden.csv" />
    <Testimonial quote="Endlich sehe ich, welche Postleitzahlen als Zahl kamen und die Null verloren haben." initials="PR" role="Versand" />
    <Testimonial quote="Der Vergleich zum Vortag zeigt jede geänderte Bestellung auf einen Blick." initials="KS" role="Kasse" icon="cash-register" note="Filiale Süd" />
  </Grid>
</Specimen>
