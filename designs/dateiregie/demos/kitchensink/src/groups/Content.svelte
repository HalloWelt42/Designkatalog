<script>
  import {
    Heading,
    DisplayHeading,
    Eyebrow,
    Lead,
    InlineText,
    CodeInline,
    CodeBlock,
    Kbd,
    Blockquote,
    List,
    DescriptionList,
    Prose,
    DataTable,
    Figure,
    FileKindBadge,
    StateBadge,
    Panel,
    LABEL,
  } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-dr-marke text-dr-text-3';
  const sub = 'text-dr-marke text-dr-text-2';

  const RULE = `{
  "neuerName": "Beleg-{nr}",
  "nummer": { "ab": 1, "schritt": 1, "stellen": 3 },
  "reihenfolge": "datum",
  "endung": "klein"
}`;
  const LONG_LINE = 'jq \'.vorlagen[] | select(.art == "namen") | .titel\' ~/Ablage/Einstellungen/vorlagen.json | sort | uniq -c | sort -rn';

  const ENTRIES = [
    { term: 'Stammordner', value: '/Users/beispiel/Ablage', kind: 'code' },
    { term: 'Dateien', value: '1.284', kind: 'zahl' },
    { term: 'Profil', value: 'Allgemein' },
    { term: 'Geändert', value: '12.11.2026, 10:30', kind: 'zahl' },
    { term: 'Anweisung', value: 'alle E-Books mit Anna im Namen, außer Entwürfe; dazu die Hörbücher aus dem Ordner Probe' },
  ];

  const columns = [
    { key: 'art', label: 'Art', width: 'art', sortable: true },
    { key: 'name', label: 'Name', sortable: true, kind: 'name' },
    { key: 'groesse', label: 'Größe', width: 'zahl', sortable: true, kind: 'zahl' },
    { key: 'zeit', label: 'Geändert', width: 'zeit', sortable: true, kind: 'zeit' },
    { key: 'stand', label: 'Stand', width: '22%' },
  ];
  const ROWS = [
    { id: 't1', art: 'epub', name: 'Teil 10.epub', groesse: 2516582, zeit: '12.11.2026, 10:30', stand: 'bereit' },
    { id: 't2', art: 'epub', name: 'Teil 2.epub', groesse: 734003, zeit: '02.11.2026, 17:40', stand: 'gleich' },
    { id: 't3', art: 'pdf', name: 'Rechnung 2026-11 Stadtwerke.pdf', groesse: 186368, zeit: '14.11.2026, 07:55', stand: 'konflikt' },
    { id: 't4', art: 'm4a', name: 'Aufnahme Probe.m4a', groesse: 9751756, zeit: '27.09.2026, 20:05', stand: 'ausgelassen' },
  ];
  const size = (n) => (n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB`);
  let tableSort = $state({ key: 'name', dir: 'asc' });
  const sortWords = { art: 'Art', name: 'Name', groesse: 'Größe', zeit: 'Geändert' };
</script>

{#snippet cell(row, column)}
  {#if column.key === 'art'}<FileKindBadge ending={row.art} />
  {:else if column.key === 'groesse'}{size(row.groesse)}
  {:else if column.key === 'stand'}<StateBadge state={row.stand} />
  {:else}{row[column.key]}{/if}
{/snippet}

<Specimen id="dateiregie/heading">
  <div class="grid gap-3">
    {#each [[1, 'Seitentitel, 20 px 700', 'Auswählen'], [2, 'Fenstertitel, 16 px 700', 'Vorlagen'], [3, 'Tafeltitel als Etikett, 13 px 600', 'Filter'], [4, 'tiefer, 14 px 600', 'Neues Profil']] as [level, note, text] (level)}
      <div class="grid grid-cols-[14rem_minmax(0,1fr)] items-baseline gap-3">
        <span class={caption}>Ebene {level}: {note}</span>
        <Heading level={/** @type {any} */ (level)} icon={level === 3 ? 'filter' : undefined}>{text}</Heading>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="dateiregie/display-heading">
  <div class="grid gap-4">
    <DisplayHeading icon="folder-open">Dateien gezielt umbenennen</DisplayHeading>
    <DisplayHeading size="lg" as="p">Ruhig und genau</DisplayHeading>
    <p class={sub}>36 px und 48 px, Barlow 700, Zeilenhöhe 1,1; keine Großbuchstaben, kein Verlauf.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/eyebrow">
  <div class="grid gap-3">
    <Eyebrow>Schritt 1 von 3</Eyebrow>
    <Eyebrow icon="filter">Filter</Eyebrow>
    <Eyebrow icon="wand-magic-sparkles" tone="akzent">Anweisung an die Leitstelle</Eyebrow>
  </div>
</Specimen>

<Specimen id="dateiregie/lead">
  <Lead>Dateiregie arbeitet nur innerhalb des Stammordners und seiner Unterordner. Die Vorschau zeigt sofort, was passiert; erst der Primärknopf benennt um, und alles lässt sich zurücknehmen.</Lead>
</Specimen>

<Specimen id="dateiregie/inline-text">
  <div class="grid gap-3 text-dr-gross">
    <p>Im Ordner liegen <InlineText>30 Dateien</InlineText>, davon <InlineText variant="zahl">1.284</InlineText> Bilder mit zusammen <InlineText variant="zahl">2,4 MB</InlineText>.</p>
    <p>Der Pfad <InlineText variant="code">/Users/beispiel/Ablage/Belege 2026</InlineText> bricht an jeder Stelle um, der Platzhalter <InlineText variant="platzhalter">{'{nr}'}</InlineText> nie.</p>
    <p><InlineText variant="klein">Nebentext 14 px</InlineText>, <InlineText variant="leise">leise</InlineText>, <InlineText variant="problem">Problem in Gefahrfarbe</InlineText>, ein <InlineText variant="treffer">Treffer</InlineText>, <InlineText variant="em">betont</InlineText> und <InlineText variant="del">gestrichen</InlineText>.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/code-inline">
  <p class="max-w-[60ch] text-dr-gross">Die Vorlagen liegen in <CodeInline>vorlagen.json</CodeInline>; ein Name wie <CodeInline>Beleg-{'{nr}'}.pdf</CodeInline> wird zu <CodeInline>Beleg-001.pdf</CodeInline>. Lange Pfade wie <CodeInline>/Users/beispiel/Ablage/Belege 2026/Rechnungen/Stadtwerke</CodeInline> brechen sauber um.</p>
</Specimen>

<Specimen id="dateiregie/code-block">
  <div class="grid grid-cols-2 gap-4">
    <div class="grid content-start gap-2"><p class={LABEL}>Mit Kopf und Kopieren</p><CodeBlock code={RULE} label="regel.json" copy /></div>
    <div class="grid content-start gap-2"><p class={LABEL}>Ohne Kopf, lange Zeile rollt waagrecht</p><CodeBlock code={LONG_LINE} /></div>
    <div class="grid content-start gap-2 col-span-2"><p class={LABEL}>Begrenzte Höhe rollt senkrecht</p><CodeBlock code={Array.from({ length: 14 }, (_, i) => `Beleg-${String(i + 1).padStart(3, '0')}.pdf`).join('\n')} label="Neue Namen" maxHeight="sm" copy /></div>
  </div>
</Specimen>

<Specimen id="dateiregie/kbd">
  <div class="flex flex-wrap items-center gap-6 text-dr-klein">
    <span class="flex items-center gap-2"><Kbd keys={['⌘', ',']} label="Befehl Komma" />Einstellungen</span>
    <span class="flex items-center gap-2"><Kbd keys={['⌘', '⇧', 'H']} label="Befehl Umschalt H" />Verlauf</span>
    <span class="flex items-center gap-2"><Kbd keys={['Strg', 'O']} separator="+" />Stammordner wählen</span>
    <span class="flex items-center gap-2"><Kbd keys={['Esc']} />Abbrechen</span>
    <span class="flex items-center gap-2"><Kbd keys={['Enter']} />Übernehmen</span>
  </div>
</Specimen>

<Specimen id="dateiregie/blockquote">
  <div class="grid max-w-[40rem] gap-3">
    <Blockquote source="Grundsatz der Oberfläche">Farbe trägt immer Bedeutung. Ein Zustand erscheint nie nur über Farbe, Symbol oder Form kommen dazu.</Blockquote>
    <Blockquote>Ohne Quelle: nur der Satz auf der Bereichsfläche.</Blockquote>
  </div>
</Specimen>

<Specimen id="dateiregie/list">
  <div class="grid grid-cols-4 gap-4">
    <div class="grid content-start gap-2"><p class={LABEL}>Punkte (Eingaben)</p><List items={['Endungen: .epub', 'Enthält nicht: entwurf', 'Neuer Name: Beleg-{nr}']} /></div>
    <div class="grid content-start gap-2"><p class={LABEL}>Nummern</p><List variant="nummern" items={['Stammordner wählen', 'Dateien auswählen', 'Neue Namen prüfen', 'Umbenennen']} /></div>
    <div class="grid content-start gap-2"><p class={LABEL}>Schlicht</p><List variant="schlicht" items={['Allgemein', 'Belege', 'Fotos']} /></div>
    <div class="grid content-start gap-2">
      <p class={LABEL}>Mit Symbol</p>
      <List variant="symbole" items={['Vorschau vor dem Umbenennen', 'Rückgängig jederzeit', { text: 'Konflikte sperren ihre Zeile', icon: 'triangle-exclamation', tone: 'gefahr' }, { text: 'Leitstelle als zweite Option', icon: 'robot', tone: 'info' }]} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/description-list">
  <div class="grid grid-cols-[minmax(0,1fr)_17rem] gap-4">
    <Panel title="Auftrag 7f3a9c" icon="pen-to-square"><DescriptionList items={ENTRIES} /></Panel>
    <Panel title="schmal" icon="table-list"><DescriptionList items={ENTRIES.slice(0, 3)} /></Panel>
  </div>
  <p class={[sub, 'mt-3']}>Unter 20rem Feldbreite steht die Bezeichnung über dem Wert.</p>
</Specimen>

<Specimen id="dateiregie/prose">
  <Panel>
    <Prose>
      <h2>Umbenennen in drei Schritten</h2>
      <p>Dateiregie arbeitet nur innerhalb des Stammordners. Zuerst wählst du die Dateien aus, dann setzt du eine Regel, und die Vorschau zeigt sofort den neuen Namen jeder Datei.</p>
      <p>Ein Platzhalter wie <code>{'{nr}'}</code> zählt fortlaufend; mehr dazu steht in der <a href="#el-dateiregie-prose">Übersicht der Regeln</a>.</p>
      <h3>Was passiert bei Konflikten?</h3>
      <ul>
        <li>Ein Konflikt sperrt nur seine eigene Zeile.</li>
        <li>Alle anderen Zeilen werden umbenannt.</li>
      </ul>
      <ol>
        <li>Vorschau prüfen.</li>
        <li><strong>4 Dateien umbenennen</strong> drücken.</li>
      </ol>
    </Prose>
  </Panel>
</Specimen>

<Specimen id="dateiregie/table">
  <div class="grid gap-4">
    <DataTable {columns} rows={ROWS} caption="Dateien mit Stand" bind:sort={tableSort} selected={['t1']} off={['t4']} {cell} />
    <p class={sub}>Sortiert: {sortWords[tableSort.key]} {tableSort.dir === 'asc' ? 'aufsteigend' : 'absteigend'} (natürliche Reihenfolge: "Teil 2" vor "Teil 10"). "Teil 10.epub" ist gewählt, "Aufnahme Probe.m4a" ausgelassen.</p>
    <div class="grid grid-cols-2 gap-4">
      <div class="grid w-[24rem] content-start gap-2">
        <p class={LABEL}>Schmal: rollt waagrecht statt abzuschneiden</p>
        <DataTable columns={columns.slice(1)} rows={ROWS} caption="Dateien" minWidth="vergleich" {cell} />
      </div>
      <div class="grid content-start gap-2">
        <p class={LABEL}>Begrenzte Höhe, Kopf bleibt stehen, sichtbare Beschriftung</p>
        <DataTable columns={[{ key: 'name', label: 'Name' }, { key: 'zeit', label: 'Geändert', width: 'zeit', kind: 'zeit' }]} rows={[...ROWS, ...ROWS.map((r) => ({ ...r, id: r.id + 'b' })), ...ROWS.map((r) => ({ ...r, id: r.id + 'c' }))]} caption="Zuletzt geändert" showCaption maxHeight="sm" />
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/figure">
  <div class="grid grid-cols-3 gap-4">
    <Figure caption="Ruhiger Raum in Blau: so leise sollen Flächen wirken." source="Bild: Beispielinhalt">
      {#snippet cover()}<Bild bild={bildFuer('b1')} eager />{/snippet}
    </Figure>
    <Figure caption="Stadt von oben als Bild für ein strenges Raster." ratio="video">
      {#snippet cover()}<Bild bild={bildFuer('b2')} eager />{/snippet}
    </Figure>
    <Figure caption="Ohne Bild bleibt der Platzhalter sichtbar." ratio="square" />
  </div>
</Specimen>
