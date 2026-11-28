<script>
  import {
    Heading,
    DisplayHeading,
    Eyebrow,
    Lead,
    InlineText,
    Blockquote,
    List,
    DescriptionList,
    Prose,
    CodeInline,
    CodeBlock,
    Kbd,
    Table,
    Figure,
    Grid,
    ToggleButton,
    EYEBROW,
  } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-ki-klein text-ki-tinte-leise';
  const token = 'font-ki-code text-ki-klein text-ki-tinte-leise';

  const packs = [
    { id: 1, gekauft: '12.09.2026', haltbar: 'kein Datum', zu: '2 Karton', offen: '1 mit 29 Tabs', preis: '5,49 EUR' },
    { id: 2, gekauft: '03.08.2026', haltbar: '01.03.2027', zu: '1 Karton', offen: '0', preis: '5,29 EUR' },
    { id: 3, gekauft: '20.06.2026', haltbar: '01.12.2026', zu: '0', offen: '0', preis: '4,99 EUR' },
    { id: 4, gekauft: '02.05.2026', haltbar: '01.11.2026', zu: '0', offen: '0', preis: '4,99 EUR' },
    { id: 5, gekauft: '11.03.2026', haltbar: '01.09.2026', zu: '0', offen: '0', preis: '4,79 EUR' },
    { id: 6, gekauft: '28.01.2026', haltbar: '01.07.2026', zu: '0', offen: '0', preis: '4,79 EUR' },
  ];
  const packCols = [
    { key: 'gekauft', label: 'Gekauft am', nowrap: true },
    { key: 'haltbar', label: 'Haltbar bis', nowrap: true },
    { key: 'zu', label: 'Ungeöffnet', numeric: true },
    { key: 'offen', label: 'Angebrochen', numeric: true },
    { key: 'preis', label: 'Preis', numeric: true },
  ];
  let picked = $state([1]);

  const snippet = `# Lager sichern
kiste sicherung --ziel /mnt/sicherung --mit-bildern
kiste etiketten drucken --behaelter R2D5 --format a4-raster-3x8 --seiten-rand 8mm --nur-neue-codes-seit 2026-09-01`;
</script>

<Specimen id="kiste/heading">
  <div class="grid grid-cols-[22.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class="grid content-start gap-3">
      <span class={EYEBROW}>Telefon</span>
      {#each [1, 2, 3, 4, 5, 6] as l (l)}<Heading level={l}>h{l} Kühlschrank</Heading>{/each}
    </div>
    <div data-oberflaeche="rechner" class="grid content-start gap-3">
      <span class={EYEBROW}>Rechner</span>
      {#each [1, 2, 3, 4, 5, 6] as l (l)}<Heading level={l}>h{l} Kühlschrank in der Küche</Heading>{/each}
      <Heading level={2} look={3}>h2 im Aussehen von h3</Heading>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/display-heading">
  <div class="grid gap-4">
    <DisplayHeading size={1} brand>Kiste</DisplayHeading>
    <DisplayHeading size={2} level={2} accent="liegt wo">Was</DisplayHeading>
    <DisplayHeading size={3} level={2}>Papier trägt, Tinte schreibt</DisplayHeading>
    <DisplayHeading size={4} level={2} accent="zeichnet aus.">Messing</DisplayHeading>
  </div>
</Specimen>

<Specimen id="kiste/eyebrow">
  <div class="grid gap-3">
    <Eyebrow>Stammdaten</Eyebrow>
    <Eyebrow>5 Einträge</Eyebrow>
    <Eyebrow tone="messing" number="03">Haltbarkeit</Eyebrow>
    <Eyebrow number="12">Etiketten</Eyebrow>
  </div>
</Specimen>

<Specimen id="kiste/lead">
  <div class="grid gap-2">
    <Heading level={1}>Zuhause</Heading>
    <Lead><b>4</b> Hauptbereiche, <b>224</b> Gegenstände. Was liegt wo, und wie viel davon: das Lagerbuch des Haushalts auf Karopapier.</Lead>
  </div>
</Specimen>

<Specimen id="kiste/inline-text">
  <div class="grid max-w-[68ch] gap-3">
    <p>
      Die <InlineText>Geschirrtabs</InlineText> liegen <InlineText as="em">meist</InlineText> im Spülenschrank;
      <InlineText as="small">zuletzt gezählt am 12.09.</InlineText>
    </p>
    <p>Suche nach Tab: Geschirr<InlineText as="mark">tab</InlineText>s, Spül<InlineText as="mark-aktiv">tab</InlineText>s, Glanz<InlineText as="mark">tab</InlineText>s</p>
    <p>Preis <InlineText as="del">5,49 EUR</InlineText> <InlineText as="ins">4,99 EUR</InlineText> · <InlineText as="leise">Mindestbestand nicht gesetzt</InlineText></p>
    <p>Leistung <InlineText as="wert">750 W</InlineText> · Garantie noch <InlineText as="errechnet">162 Tage</InlineText> <InlineText as="small">errechnet</InlineText></p>
  </div>
</Specimen>

<Specimen id="kiste/blockquote">
  <Grid cols={2} gap={4}>
    <Blockquote cite="Leitsatz der Kiste">Papier trägt, Tinte schreibt, Messing zeichnet aus.</Blockquote>
    <Blockquote cite="Hilfe, Abschnitt Behälter" citeHref="#el-kiste-blockquote">Ein Behälter kann anderes enthalten. Ein Ding liegt nur irgendwo, und genau dort sucht man es zuerst.</Blockquote>
  </Grid>
</Specimen>

<Specimen id="kiste/list">
  <Grid cols={3} gap={6}>
    <div class="grid content-start gap-2"><code class={token}>bullet</code><List items={['Kühlschrank', 'Vorratsschrank', 'Spülenschrank mit Geschirrtabs, Spülmittel und Lappen']} /></div>
    <div class="grid content-start gap-2"><code class={token}>number</code><List variant="number" items={['Code scannen', 'Menge wählen', 'Buchen']} /></div>
    <div class="grid content-start gap-2"><code class={token}>plain</code><List variant="plain" items={['Wohnung', 'Garage', 'Garten']} /></div>
    <div class="grid content-start gap-2"><code class={token}>inline</code><List variant="inline" items={['Wohnung', 'Küche', 'Kühlschrank', 'Milch']} /></div>
    <div class="grid content-start gap-2"><code class={token}>check</code><List variant="check" items={['Codes auf jedem Behälter', 'Haltbarkeit im Blick', 'Einkaufsliste von selbst']} /></div>
  </Grid>
</Specimen>

<Specimen id="kiste/description-list">
  <Grid cols={2} gap={6}>
    <div class="grid content-start gap-2">
      <code class={token}>stacked</code>
      <DescriptionList items={[{ term: 'Behälter', text: 'Kann anderes enthalten: Raum, Schrank, Kiste.' }, { term: 'Gegenstand', text: 'Liegt nur irgendwo und hat eine Menge.' }]} />
    </div>
    <div class="grid content-start gap-2">
      <code class={token}>horizontal</code>
      <DescriptionList layout="horizontal" items={[{ term: 'Mindestbestand', text: 'Fällt die Menge darunter, kommt der Eintrag auf die Einkaufsliste.' }, { term: 'Bald fällig', text: 'Sieben Tage vor dem Haltbarkeitsdatum.' }, { term: 'Code', text: 'Vier bis sechs Zeichen ohne I, L, O und U.' }]} />
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/prose">
  <Prose>
    <p>Ein <strong>Code</strong> steht auf dem Etikett und führt beim Scannen direkt zum Eintrag. Er hat vier Zeichen, zum Beispiel <code>T9B5</code>.</p>
    <h2>Etikett drucken</h2>
    <ol>
      <li>Behälter öffnen und <a href="#el-kiste-prose">Etikett</a> wählen.</li>
      <li>Größe wählen: klein für Dosen, groß für Kisten.</li>
      <li>Drucken und aufkleben; der Code gilt sofort.</li>
    </ol>
    <h2>Was der Code nicht kann</h2>
    <ul>
      <li>Er sagt nichts über den Inhalt.</li>
      <li>Er wird nie wiederverwendet, auch nicht nach dem Löschen.</li>
    </ul>
    <table>
      <thead><tr><th>Größe</th><th>Für</th><th>Maße</th></tr></thead>
      <tbody>
        <tr><td>klein</td><td>Dosen, Gläser, Gewürze</td><td>25 x 25 mm</td></tr>
        <tr><td>groß</td><td>Kisten, Schubladen, Kartons im Keller und auf dem Dachboden</td><td>50 x 70 mm</td></tr>
      </tbody>
    </table>
  </Prose>
</Specimen>

<Specimen id="kiste/code-inline">
  <p class="max-w-[68ch]">Mit <CodeInline>kiste sicherung</CodeInline> entsteht eine Sicherung; die Datei <CodeInline>lager-2026-11-28.zip</CodeInline> enthält alle Bilder.</p>
</Specimen>

<Specimen id="kiste/code-block">
  <Grid cols={2} gap={4}>
    <CodeBlock code={snippet} title="Umbruch" copy />
    <CodeBlock code={snippet} title="Rollen, mit Nummern" wrap={false} numbers />
  </Grid>
</Specimen>

<Specimen id="kiste/kbd">
  <div class="flex flex-wrap items-center gap-6">
    <span>Suchen <Kbd keys={['Strg', 'K']} /></span>
    <span>Neu <Kbd keys={['N']} /></span>
    <span>Aktionen <Kbd keys={['Umschalt', 'F10']} /></span>
    <span>Schließen <Kbd>Esc</Kbd></span>
    <span class="text-ki-titel-3 ki-titelschrift">Im Titel <Kbd keys={['Strg', 'Z']} /></span>
  </div>
</Specimen>

<Specimen id="kiste/table">
  <div class="grid gap-6">
    <div class="grid gap-2">
      <code class={token}>Packungen, Hover, gewählte Zeile, leer</code>
      <Table caption="Packungen" columns={packCols} rows={packs.slice(0, 3)} hover selected={picked} muted={[3]} />
      <div class="flex flex-wrap gap-2">
        {#each packs.slice(0, 3) as p (p.id)}
          <ToggleButton shape="pill" pressed={picked.includes(p.id)} onchange={(on) => (picked = on ? [p.id] : [])}>Zeile {p.id} wählen</ToggleButton>
        {/each}
      </div>
    </div>
    <Grid cols={2} gap={6}>
      <div class="grid content-start gap-2"><code class={token}>striped dense</code><Table columns={packCols} rows={packs.slice(0, 4)} striped dense /></div>
      <div class="grid content-start gap-2"><code class={token}>bordered</code><Table columns={packCols.slice(0, 3)} rows={packs.slice(0, 3)} bordered /></div>
    </Grid>
    <div class="grid gap-2"><code class={token}>sticky, eigenes Rollfeld</code><Table columns={packCols} rows={packs} sticky height="kurz" hover /></div>
  </div>
</Specimen>

<Specimen id="kiste/figure">
  <Grid cols={3} gap={4}>
    <Figure caption="Werkbank in der Garage" credit="Foto: Alex">{#snippet cover()}<Bild bild={bildFuer('b4')} />{/snippet}</Figure>
    <Figure ratio="square" caption="Obstkiste im Keller, ganz eingepasst">{#snippet cover()}<Bild bild={bildFuer('n8')} />{/snippet}</Figure>
    <Figure ratio="video" caption="16:9, noch ohne Bild" />
  </Grid>
</Specimen>
