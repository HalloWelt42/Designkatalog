<script>
  // Muster der Gruppe Content: je Kennung ein Specimen-Block. Bauteile aus @designkatalog/strukturblick importieren.
  import {
    Heading, DisplayHeading, Eyebrow, Lead, Mark, Blockquote, List, DescriptionList, Prose, Code, CodeBlock, CodeLines,
    Kbd, Table, Figure, ReferenceBox, ExampleBox, DocsLayout, Badge, Counter, Grid, SearchInput,
  } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  let suche = $state('preis');
  let zeile = $state(1);
  let kopiert = $state('');
  let thema = $state('zeiger');
  let themenSuche = $state('');
  const THEMEN = [
    { title: 'Pfade und Abfragen', items: [
      { id: 'zeiger', label: 'JSON-Zeiger und jq-Pfade', icon: 'route' },
      { id: 'jsonpath', label: 'JSONPath', icon: 'route' },
      { id: 'jq', label: 'jq-Filter', icon: 'filter' },
      { id: 'sql', label: 'SQL über Dokumente', icon: 'database' },
    ] },
    { title: 'Formate', items: [
      { id: 'csv', label: 'CSV-Dialekt', icon: 'table' },
      { id: 'ndjson', label: 'NDJSON', icon: 'bars' },
      { id: 'anker', label: 'YAML-Anker und Verweise', icon: 'anchor' },
      { id: 'text', label: 'Zahlen als Text', icon: 'hashtag' },
    ] },
    { title: 'Prüfen', items: [{ id: 'schema', label: 'JSON Schema', icon: 'file-shield' }] },
  ];
  const themaName = $derived(THEMEN.flatMap((g) => g.items).find((t) => t.id === thema)?.label ?? '');

  const SCHEMA = `{
  "$id": "bestellung",
  "type": "object",
  "required": ["nr", "datum", "kunde"],
  "properties": {
    "nr": { "type": "string", "pattern": "^B-[0-9]{5}$" },
    "menge": { "type": "integer", "minimum": 1 },
    "bezahlt": { "type": "boolean" },
    "notiz": null
  }
}`;
</script>

<Specimen id="strukturblick/heading">
  <div class="grid gap-3">
    <Heading level={1}>Seitentitel: Einstellungen</Heading>
    <Heading level={2} icon="table">Tafeltitel: Spezifikation</Heading>
    <Heading level={3}>Zwischentitel: So sind sie gebaut</Heading>
    <Heading level={4}>Tiefe Ebene: Bevor du speicherst</Heading>
    <Heading level={2} variant="title">Doppelte Kundennummern{#snippet after()}<Counter value={3} />{/snippet}</Heading>
  </div>
</Specimen>

<Specimen id="strukturblick/display-heading">
  <div class="grid gap-6">
    <DisplayHeading icon="sitemap" id="schau-kurz">Daten lesen und umbauen</DisplayHeading>
    <div class="max-w-2xl">
      <DisplayHeading icon="sitemap" level={2}>Bestellungen, Kunden und Dienste lesen, prüfen und umbauen</DisplayHeading>
    </div>
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Langer Titel bricht neben dem Symbol um, das Symbol bleibt vor der ersten Zeile.</p>
</Specimen>

<Specimen id="strukturblick/eyebrow">
  <div class="grid max-w-md gap-3">
    <Eyebrow>Prüfen und umbauen</Eyebrow>
    <Eyebrow icon="crosshairs">Dein gewählter Wert: 2.59</Eyebrow>
    <Eyebrow as="h3">Häufigste Werte{#snippet after()}<span class="font-sb-mono">58 verschiedene</span>{/snippet}</Eyebrow>
    <Eyebrow>Gewählt{#snippet after()}<Badge>Zahl</Badge>{/snippet}</Eyebrow>
  </div>
</Specimen>

<Specimen id="strukturblick/lead">
  <div class="grid gap-4">
    <Lead>Jede Seite der Vorlage als Entwurf: Arbeitsplatz und Ansichten, Abfrage und Befehle, Bereinigen, Werkzeuge und die Verwaltung. Ein Klick öffnet sie in beiden Themen.</Lead>
    <Lead size="article">Beide beschreiben den Weg zu einem Wert. Ein Zeiger zeigt immer auf genau eine Stelle, ein jq-Pfad kann viele Stellen auf einmal treffen.</Lead>
  </div>
</Specimen>

<Specimen id="strukturblick/mark">
  <div class="grid max-w-2xl gap-3 text-sb-klein">
    <SearchInput bind:value={suche} label="Begriff markieren" placeholder="Begriff markieren" class="w-[18rem]" />
    <p class="m-0 font-sb-mono"><Mark text=".bestellungen[1].positionen[0].preis" query={suche} /></p>
    <p class="m-0"><Mark text="Der Preis steht als Zahl; jeder Preis über 30 ist auffällig." query={suche} /></p>
    <p class="m-0">Fester Treffer im Satz: in <Mark>Leipzig</Mark> und Umgebung.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/blockquote">
  <Blockquote source="Regel der Entwürfe, Abschnitt Farben">
    Abzeichen und Bänder stehen auf einfachen, deckenden Farben, nicht auf Transparenz.
  </Blockquote>
</Specimen>

<Specimen id="strukturblick/list">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={6}>
    <List items={['Zeiger und jq zählen Listen ab 0.', 'Im Zeiger steht ~1 für einen Schrägstrich.', 'Ein jq-Pfad kann mehrere Stellen treffen.']} />
    <List variant="steps" items={['.bestellungen[] nimmt jeden Eintrag', 'select(.bezahlt | not) behält die unbezahlten', '{nr, summe} baut ein kleines Objekt']}>
      {#snippet item(text)}<Code lang="jq" text={text.split(' ')[0]} /> {text.slice(text.indexOf(' ') + 1)}{/snippet}
    </List>
    <List
      variant="status"
      items={[
        { text: 'Kopfzeile erkannt', tone: 'good' },
        { text: 'Trennzeichen Semikolon', tone: 'good' },
        { text: '3 Zeilen mit zu vielen Feldern', tone: 'warn' },
        { text: 'Zeile 412 nicht lesbar', tone: 'error' },
        { text: 'Kein Schema angegeben', tone: 'muted' },
      ]}
    />
  </Grid>
</Specimen>

<Specimen id="strukturblick/description-list">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
    <DescriptionList
      items={[
        { term: 'Vorkommen', value: '342 in 128 Bestellungen', mono: true },
        { term: 'Spanne', value: '0.89 bis 39.90', mono: true },
        { term: 'Vorher', value: '2.49', note: '(vor 1 Minute)', mono: true },
        { term: 'Zeiger', value: '/bestellungen/1/positionen/0/preis', mono: true },
      ]}
    />
    <DescriptionList
      variant="dense"
      items={[
        { term: 'Erwartet', value: 'Text aus 5 Ziffern' },
        { term: 'Gefunden', value: '"4109"', mono: true, tone: 'text-sb-typ-text' },
      ]}
    />
  </Grid>
</Specimen>

<Specimen id="strukturblick/prose">
  <div class="bg-sb-panel px-6 py-4 sb-erhaben">
    <Prose>
      <h1>JSON-Zeiger und jq-Pfade</h1>
      <div class="flex flex-wrap gap-2"><Badge>Pfade</Badge><Badge tone="second">JSON, YAML</Badge></div>
      <p class="mt-3">Beide beschreiben den Weg zu einem Wert. Ein Zeiger zeigt immer auf genau eine Stelle. Ein jq-Pfad kann auch viele Stellen auf einmal treffen und gleich weiterrechnen.</p>
      <h2>So sind sie gebaut</h2>
      <p>Der Zeiger reiht Schlüssel mit Schrägstrichen: <Code text="/bestellungen/1/preis" />. Der jq-Pfad nimmt Punkte und eckige Klammern: <Code lang="jq" text=".bestellungen[1].preis" />.</p>
      <ul>
        <li>Beide zählen Listen ab 0.</li>
        <li>Alle Einträge einer Liste trifft nur jq mit <Code lang="jq" text=".[]" />.</li>
      </ul>
      <p class="text-sb-klein text-sb-text-3">Quelle: eigene Zusammenfassung der beiden Schreibweisen.</p>
    </Prose>
  </div>
</Specimen>

<Specimen id="strukturblick/code">
  <p class="m-0 max-w-[64ch] text-sb-gross leading-[1.6]">
    Schreibe <Code text="kunde.plz" /> als Text, damit die führende Null bleibt. Gefärbt: <Code lang="jq" text=".bestellungen[] | select(.bezahlt | not)" />,
    in SQL <Code lang="sql" text="SELECT count(*) FROM kunden" />, ein Wert <Code lang="json" text={'"04109"'} />.
  </p>
</Specimen>

<Specimen id="strukturblick/code-block">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <CodeBlock code={SCHEMA} lang="json" label="Schema" />
    <div class="grid gap-3 self-start">
      <CodeBlock lang="yaml" code={'standard: &standard\n  neustart: immer\n  # Kommentar bleibt grau\ndienste:\n  - name: ablage\n    <<: *standard\n    port: 8420'} />
      <CodeBlock lang="jq" result code={'group_by(.kunde.stadt) | map({stadt: .[0].kunde.stadt, anzahl: length})'} />
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/code-lines">
  <Grid cols={{ base: 1, '@5xl': 2 }} gap={3}>
    <div class="overflow-x-auto bg-sb-eingabe sb-mulde">
      <CodeLines
        lang="json"
        label="Fundstelle"
        lines={[
          { skip: 'Zeile 1 bis 979 unverändert' },
          { n: 980, text: '    {', kind: 'quiet' },
          { n: 981, text: '      "nr": "B-24054",' },
          { n: 982, text: '      "kunde": {' },
          { n: 983, text: '        "name": "Henrik Lange",' },
          { n: 984, text: '        "plz": "4109",', kind: 'marked', range: { from: 15, to: 21, tone: 'error' }, note: { text: 'PLZ hat 4 statt 5 Ziffern (pattern ^[0-9]{5}$)' } },
          { n: 985, text: '        "stadt": "Leipzig "', range: { from: 17, to: 27, tone: 'warn' }, note: { text: 'Leerzeichen am Ende', tone: 'warn' } },
          { n: 986, text: '      },', kind: 'quiet' },
        ]}
      />
    </div>
    <div class="overflow-x-auto bg-sb-eingabe sb-mulde">
      <CodeLines
        lang="json"
        label="Vorschau der Reparatur"
        lines={[
          { n: 1, text: '{ "nr": "B-24017", "summe": 21.84 }' },
          { n: 2, sign: '-', kind: 'remove', text: '{ "nr": "B-24018" "summe": 34.94 }' },
          { n: 2, sign: '+', kind: 'add', text: '{ "nr": "B-24018", "summe": 34.94 }', range: { from: 17, to: 18, tone: 'new' } },
          { n: 3, text: '{ "nr": "B-24019", "summe": 13.80 }' },
        ]}
      />
    </div>
  </Grid>
  <div class="mt-3 overflow-x-auto bg-sb-eingabe sb-mulde">
    <CodeLines
      lang="code"
      label="Erzeugter Code"
      lines={[
        { n: 1, text: '// erzeugt aus bestellungen.json' },
        { n: 2, text: 'export interface Bestellung {' },
        { n: 3, text: '  nr: string;' },
        { n: 4, text: '  positionen: Position[];' },
        { n: 5, text: '}' },
        { n: 6, text: 'function summe($bestellung) { return total($bestellung); }' },
      ]}
    />
  </div>
</Specimen>

<Specimen id="strukturblick/kbd">
  <div class="flex flex-wrap items-center gap-6 text-sb-klein">
    <span class="flex items-center gap-2">Befehl suchen <Kbd keys={['⌘', 'K']} label="Befehl K" /></span>
    <span class="flex items-center gap-2">Übernehmen <Kbd>Enter</Kbd></span>
    <span class="flex items-center gap-2">Abbrechen <Kbd>Esc</Kbd></span>
    <span class="flex items-center gap-2">Voriger Treffer <Kbd keys={['⇧', 'F3']} label="Umschalt F3" /></span>
    <span class="flex items-center gap-2">Namen ergänzen <Kbd>Tab</Kbd></span>
  </div>
</Specimen>

<Specimen id="strukturblick/table">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <Table
      class="self-start"
      caption="Zeiger und jq-Pfade"
      columns={[
        { key: 'teil', label: 'Teil' },
        { key: 'zeiger', label: 'JSON-Zeiger', kind: 'mono' },
        { key: 'jq', label: 'jq-Pfad', kind: 'mono' },
      ]}
      rows={[
        { teil: 'Ganzes Dokument', zeiger: '""', jq: '.' },
        { teil: 'Schlüssel', zeiger: '/kunde', jq: '.kunde' },
        { teil: 'Listeneintrag', zeiger: '/positionen/0', jq: '.positionen[0]' },
        { teil: 'Alle Einträge', zeiger: 'gibt es nicht', jq: '.positionen[]' },
      ]}
    />
    <div>
      <Table
        caption="Spezifikation der Testdaten"
        bind:selected={zeile}
        onselect={() => {}}
        columns={[
          { key: 'feld', label: 'Feld', kind: 'field' },
          { key: 'erzeuger', label: 'Erzeuger' },
          { key: 'anzahl', label: 'Anzahl', kind: 'number' },
        ]}
        rows={[
          { feld: 'kundennr', erzeuger: 'Folge K-#####', anzahl: 500 },
          { feld: 'name', erzeuger: 'Vorname und Name', anzahl: 500 },
          { feld: 'plz', erzeuger: 'Ziffern, 5 Stellen', anzahl: 500 },
          { feld: 'umsatz', erzeuger: 'Betrag 0 bis 10.000', anzahl: 1250 },
        ]}
      />
      <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: Zeile {zeile + 1}</p>
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/figure">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={3}>
    <Figure caption="Abbildung 1: Ein festes Raster nimmt Entscheidungen ab.">
      {#snippet cover()}<Bild bild={bildFuer('b2')} />{/snippet}
    </Figure>
    <Figure ratio="photo" caption="Abbildung 2: Ruhige Flächen geben dem Inhalt Raum.">
      {#snippet cover()}<Bild bild={bildFuer('b1')} />{/snippet}
    </Figure>
    <Figure ratio="photo" caption="Ohne Bild bleibt der Platzhalter sichtbar." label="Bild fehlt" />
  </Grid>
</Specimen>

<Specimen id="strukturblick/reference-box">
  <div class="max-w-[64ch]">
    <ReferenceBox
      title="Dein gewählter Wert: 2.59"
      rows={[
        { term: 'Zeiger', value: '/bestellungen/1/positionen/0/preis' },
        { term: 'jq', value: '.bestellungen[1].positionen[0].preis' },
      ]}
      oncopy={(row) => (kopiert = row.term)}
    />
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Kopiert: {kopiert || 'noch nichts'}</p>
</Specimen>

<Specimen id="strukturblick/example-box">
  <div class="max-w-[48rem]">
    <ExampleBox
      title="Alle Preise über 5"
      rows={[
        { label: 'Ausdruck', code: '[.bestellungen[].positionen[].preis | select(. > 5)]', lang: 'jq' },
        { label: 'Ergebnis', code: '[6.9, 7.8, 6.9]', lang: 'json', result: true },
      ]}
    />
  </div>
</Specimen>

<Specimen id="strukturblick/docs-layout">
  <DocsLayout groups={THEMEN} bind:value={thema} bind:query={themenSuche} class="h-[40rem]">
    <h1>{themaName}</h1>
    <div class="flex flex-wrap gap-2"><Badge>Pfade</Badge><Badge tone="second">JSON, YAML</Badge></div>
    <p class="mt-3">Beide beschreiben den Weg zu einem Wert. Ein Zeiger zeigt immer auf genau eine Stelle, ein jq-Pfad kann viele Stellen auf einmal treffen.</p>
    <ReferenceBox
      title="Dein gewählter Wert: 2.59"
      rows={[
        { term: 'Zeiger', value: '/bestellungen/1/positionen/0/preis' },
        { term: 'jq', value: '.bestellungen[1].positionen[0].preis' },
      ]}
    />
    <h2>So sind sie gebaut</h2>
    <p>Der Zeiger reiht Schlüssel mit Schrägstrichen, der jq-Pfad nimmt Punkte und eckige Klammern: <Code lang="jq" text=".positionen[0]" />.</p>
    <ExampleBox
      title="Alle Preise über 5"
      rows={[
        { label: 'Ausdruck', code: '[.bestellungen[].positionen[].preis | select(. > 5)]', lang: 'jq' },
        { label: 'Ergebnis', code: '[6.9, 7.8, 6.9]', lang: 'json', result: true },
      ]}
    />
  </DocsLayout>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Gewählt: {themaName}. Suche filtert die Themen, etwa nach <span class="font-sb-mono">yaml</span>.</p>
</Specimen>
