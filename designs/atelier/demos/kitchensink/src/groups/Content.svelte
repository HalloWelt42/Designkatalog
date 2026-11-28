<script>
  import { Heading, InlineText, List, DescriptionList, Prose, CodeInline, CodeBlock, CodeEditor, Kbd, Table, Figure, Badge, Grid, Surface, TextInput, Button, IconButton, HEADLINE } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';

  const json = `{
  "projekt": "Offline-Wissen Titelbild",
  "breite": 1200,
  "hoehe": 630,
  "ebenen": 7,
  "profil": "profi",
  "gesichert": true
}`;
  const sh = `# Ausrollen auf den Rechner im Keller
cd ~/Entwicklung/Atelier
npm run build --workspace frontend
rsync -a dist/ werkbank:/srv/atelier/  # nur geänderte Dateien`;
  const css = `.be-wert:focus-within { background: var(--w-flaeche-2); }
.ebene.an { background: var(--w-wahl); }
.lineal { font-size: 9.5px; }`;

  let editorJs = $state(`// Ebenen der Werkbank: Sichtbarkeit und Deckkraft
import { ladeProjekt } from './projekt.js';

export async function sichtbareEbenen(name) {
  const projekt = await ladeProjekt(name);
  const ebenen = projekt.ebenen.filter((e) => e.sichtbar);
  return ebenen.map((e) => ({
    name: e.name,
    deckkraft: e.deckkraft ?? 100,
    maske: e.maske ? e.maske.name : null,
  }));
}

export const VORGABE = {
  breite: 1200,
  hoehe: 630,
  profil: 'profi',
};`);
  let editorFolded = $state([13]);
  let editorJson = $state(`{
  "projekt": "Offline-Wissen Titelbild",
  "breite": 1200
  "hoehe": 630,
  "ebenen": [
    { "name": "Buch", "deckkraft": 100 },
    { "name": "Licht", "deckkraft": 80 }
  ]
}`);

  // Suche und Sprünge im Editor
  let suchText = $state(`// Ebenen der Werkbank: Sichtbarkeit und Deckkraft
import { ladeProjekt } from './projekt.js';

export async function sichtbareEbenen(name) {
  var projekt = await ladeProjekt(name);
  const ebenen = projekt.ebenen.filter((e) => e.sichtbar);
  console.log(ebenen.length);
  return ebenen.map((e) => ({
    name: e.name,
    deckkraft: e.deckkraft ?? 100,
    maske: e.maske ? e.maske.name : nul,
  }));
}
// Offen: gesperrte Ebenen auslassen`);
  /** @type {any} */
  let suchEditor;
  let suche = $state('ebenen');
  let trefferNr = $state(0);
  let stelle = $state('');
  const treffer = $derived.by(() => {
    const out = [];
    const q = suche.toLowerCase();
    if (!q) return out;
    const t = suchText.toLowerCase();
    for (let i = t.indexOf(q); i !== -1; i = t.indexOf(q, i + q.length)) out.push({ start: i, end: i + q.length });
    return out;
  });
  const marken = $derived(treffer.map((m, i) => ({ ...m, current: i === trefferNr })));
  const meldungen = [
    { line: 5, level: 'warnung', message: 'var durch let oder const ersetzen' },
    { line: 7, level: 'warnung', message: 'Ausgabe auf die Konsole vor dem Ausliefern entfernen' },
    { line: 11, level: 'fehler', message: 'nul ist nicht definiert' },
    { line: 14, level: 'hinweis', message: 'Offener Punkt: gesperrte Ebenen auslassen' },
  ];
  function springe(richtung) {
    if (!treffer.length) return;
    trefferNr = (trefferNr + richtung + treffer.length) % treffer.length;
    suchEditor.select(treffer[trefferNr].start, treffer[trefferNr].end);
    liesStelle();
  }
  function liesStelle() {
    const s = suchEditor.selection();
    stelle = `Zeile ${s.line}, Spalte ${s.col}${s.text ? `, markiert "${s.text}"` : ''}`;
  }

  const usage = [
    { id: 1, werkzeug: 'Verschieben', aufrufe: 1284, zeit: 42, anteil: 31.5 },
    { id: 2, werkzeug: 'Pinsel', aufrufe: 912, zeit: 76, anteil: 22.4 },
    { id: 3, werkzeug: 'Gradationskurve', aufrufe: 344, zeit: 18, anteil: 8.4 },
    { id: 4, werkzeug: 'Per Anweisung bearbeiten (Leitstelle)', aufrufe: 121, zeit: 9, anteil: 3 },
  ];
</script>

<Specimen id="atelier/heading">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <Heading level={1}>Projekte</Heading>
    <Heading level={2} icon="sliders">Darstellung und Schrift</Heading>
    <Heading level={3} icon="arrows-up-down-left-right">
      Transformieren: Verschieben
      {#snippet aside()}<Badge plain icon="microchip">Im Browser</Badge>{/snippet}
    </Heading>
    <Heading level={4}>Zuletzt genutzt</Heading>
    <div class="w-at-tafel max-w-full">
      <Heading level={3} icon="wand-magic-sparkles">
        Per Anweisung bearbeiten mit einem sehr langen Titel, der sauber umbricht
        {#snippet aside()}<Badge plain tone="flieder" icon="server">Leitstelle</Badge>{/snippet}
      </Heading>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/inline-text">
  <p class="max-w-[70ch] leading-[1.7] text-at-text-2">
    Das Bild misst <InlineText variant="zahl">1200 x 630 px</InlineText> bei <InlineText variant="zahl">62 %</InlineText>. Neue Ebene mit
    <InlineText variant="taste">⇧⌘N</InlineText>, die Deckkraft ist <InlineText variant="zahl">100</InlineText><InlineText variant="einheit"> %</InlineText>.
    Der Auftrag läuft <InlineText variant="ort">über die Leitstelle</InlineText>; <InlineText variant="stark">das Original bleibt</InlineText>.
    Gesucht: <InlineText variant="markiert">Licht</InlineText>. Alt: <InlineText variant="entfernt">Sättigung +10</InlineText>, neu:
    <InlineText variant="neu">Sättigung +14</InlineText>. <InlineText variant="leise">Zuletzt gesichert 14:32</InlineText>
  </p>
</Specimen>

<Specimen id="atelier/list">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Strich</p>
      <List items={[{ text: 'Ebenen, Masken und Verlauf je Projekt' }, { text: 'Original bleibt unverändert', sub: 'jede Fassung liegt daneben' }, { text: 'Werkzeuge nach Profil', items: [{ text: 'Profi: alle Tafeln' }, { text: 'Redaktion: Eigenschaften und Ebenen' }] }]} />
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Nummern</p>
      <List variant="nummern" items={[{ text: 'Bild aus der Bildablage öffnen' }, { text: 'Absicht wählen: Artikelbild' }, { text: 'Zuschneiden auf 1200 x 630' }, { text: 'Weitergeben als neue Fassung' }]} />
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Symbole</p>
      <List variant="symbole" items={[{ text: 'Rechnet im Browser', icon: 'microchip' }, { text: 'Über die Leitstelle', icon: 'server', sub: 'braucht eine Verbindung' }, { text: 'Gesichert in der Kellerwolke', icon: 'cloud-arrow-up' }]} />
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/description-list">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Zeilen</p>
      <DescriptionList items={[
        { term: 'Name', value: 'Offline-Wissen Titelbild.atl' },
        { term: 'Größe', value: '1200 x 630', unit: 'px', numeric: true },
        { term: 'Speicher', value: 48.2, unit: 'MB' },
        { term: 'Ort', value: '/Kellerwolke/Atelier/Projekte/2026/Offline-Wissen/Titelbild' },
        { term: 'Geändert', value: '28.11.2026 14:32', numeric: true },
        { term: 'Farbprofil der Ausgabe', value: 'sRGB, eingebettet' },
      ]} />
    </Surface>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Info-Raster</p>
      <DescriptionList variant="raster" items={[
        { term: 'R', value: 214, title: 'Rot' },
        { term: 'F', value: '28°', title: 'Farbton' },
        { term: 'G', value: 132, title: 'Grün' },
        { term: 'S', value: '73 %', title: 'Sättigung' },
        { term: 'B', value: 58, title: 'Blau' },
        { term: 'H', value: '84 %', title: 'Helligkeit' },
        { term: 'X', value: 512, title: 'Lage X' },
        { term: 'Y', value: 288, title: 'Lage Y' },
      ]} />
    </Surface>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Gestapelt</p>
      <DescriptionList variant="stapel" items={[
        { term: 'Absicht', value: 'Artikelbild Redaktion' },
        { term: 'Ebenen', value: 7 },
        { term: 'Zuletzt geöffnet', value: 'heute 14:32', numeric: true },
      ]} />
    </Surface>
  </Grid>
</Specimen>

<Specimen id="atelier/prose">
  <Surface class="px-at-l12 py-at-l10">
    <Prose>
      <h2>Ebenen und Masken</h2>
      <p>Jede Ebene liegt über der darunter. Die Deckkraft wirkt auf alles, die Fläche nur auf die Pixel, nicht auf Stile. Eine <strong>Maske</strong> blendet Teile aus, ohne sie zu löschen; Schwarz verbirgt, Weiß zeigt.</p>
      <p>Masken entstehen aus Bausteinen: Auswahl, Farbbereich, Verlauf oder ein Vorschlag der Leitstelle. Mehr dazu unter <a href="#el-atelier-prose">Masken aus Bausteinen</a>.</p>
      <h3>Kürzel</h3>
      <ul>
        <li>Neue Ebene <kbd>⇧⌘N</kbd>, duplizieren <kbd>⌘J</kbd>, gruppieren <kbd>⌘G</kbd></li>
        <li>Deckkraft mit den Zifferntasten: <kbd>1</kbd> sind 10 %, <kbd>0</kbd> sind 100 %</li>
      </ul>
      <p>Die Einstellung steht in <code>gestaltung.toml</code> unter <code>werkbank.profil</code>.</p>
    </Prose>
  </Surface>
</Specimen>

<Specimen id="atelier/code-inline">
  <p class="max-w-[70ch] leading-[1.7] text-at-text-2">
    Die Marke <CodeInline>--at-wahl</CodeInline> mischt den Akzent in die Fläche. Kennung <CodeInline>atelier/layer-list</CodeInline>, Befehl
    <CodeInline>npm run build</CodeInline>. Ein langer Pfad bricht um: <CodeInline wrap>/Kellerwolke/Atelier/Projekte/2026/Offline-Wissen/Titelbild.atl</CodeInline>.
  </p>
</Specimen>

<Specimen id="atelier/code-block">
  <Grid cols={{ base: 1, '@xl': 2 }} gap={12}>
    <CodeBlock code={json} lang="json" title="projekt.json" highlight={[4]} />
    <CodeBlock code={sh} lang="sh" title="ausrollen.sh" />
    <CodeBlock code={css} lang="css" title="werkbank.css" lineNumbers={false} />
    <CodeBlock code={'Ein langer Satz ohne Umbruch zeigt, dass der Block waagrecht rollt, statt die Tafel zu sprengen: 1200 x 630 px, 62 %, Ebene Buch.'} copy={false} />
  </Grid>
</Specimen>

<Specimen id="atelier/code-editor">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
  <Grid cols={{ base: 1, '@xl': 2 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <CodeEditor bind:value={editorJs} bind:folded={editorFolded} lang="js" title="ebenen.js" label="Quelltext ebenen.js" class="h-[calc(15rem*var(--at-faktor))]" />
      <p class={caption}>{editorJs.split('\n').length} Zeilen · Bereich ab Zeile 14 gefaltet · Tab rückt ein, Esc gibt Tab frei</p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <CodeEditor bind:value={editorJson} lang="json" title="projekt.json" label="Quelltext projekt.json" class="h-[calc(15rem*var(--at-faktor))]" />
      <p class={caption}>Fehler am Rand: hinter "breite": 1200 fehlt das Komma; mit Komma verschwindet der Hinweis</p>
    </div>
  </Grid>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Suchen, springen, Stufen der Meldungen, ohne Fußzeile</p>
      <div class="flex flex-wrap items-center gap-at-l6">
        <TextInput bind:value={suche} label="Suchen" placeholder="Suchen" width="b150" oninput={() => (trefferNr = 0)} />
        <span class="font-at-zahl text-at-status whitespace-nowrap text-at-text-2">{treffer.length ? `${trefferNr + 1} von ${treffer.length}` : 'keine Treffer'}</span>
        <IconButton label="Voriger Treffer" icon="chevron-up" shortcut="⇧⌘G" disabled={!treffer.length} reason="Keine Treffer" onclick={() => springe(-1)} />
        <IconButton label="Nächster Treffer" icon="chevron-down" shortcut="⌘G" disabled={!treffer.length} reason="Keine Treffer" onclick={() => springe(1)} />
        <Button size="sm" onclick={() => suchEditor.gotoLine(11, 32).then(liesStelle)}>Gehe zu Zeile 11</Button>
        <Button size="sm" onclick={liesStelle}>Stelle lesen</Button>
        <span class="text-at-status text-at-text-2">{stelle}</span>
      </div>
      <CodeEditor bind:this={suchEditor} bind:value={suchText} lang="js" label="Quelltext mit Suche" diagnostics={meldungen} marks={marken} footer={false} class="h-[calc(16.5rem*var(--at-faktor))]" />
      <p class={caption}>Treffer als Fläche, der aktuelle kräftiger; Warnung, Fehler und Hinweis mit eigenem Zeichen am Rand</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/kbd">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <div class="flex flex-wrap items-center gap-at-l12">
      <span class="flex items-center gap-at-l6">Neue Ebene <Kbd keys="⇧⌘N" /></span>
      <span class="flex items-center gap-at-l6">Schrift größer <Kbd keys="⌥⌘+" /></span>
      <span class="flex items-center gap-at-l6">Schrift kleiner <Kbd keys="⌥⌘-" /></span>
      <span class="flex items-center gap-at-l6">Befehlssuche <Kbd keys="⇧⌘P" /></span>
      <span class="flex items-center gap-at-l6">Löschen <Kbd keys={['⌫']} /></span>
      <span class="flex items-center gap-at-l6">Menüleiste <Kbd keys="F10" /></span>
    </div>
    <div class="flex w-at-menue-b max-w-full flex-col border border-at-rand bg-at-flaeche py-at-l4 shadow-at-menue">
      {#each [['Neue Ebene …', '⇧⌘N'], ['Duplizieren', '⌘J'], ['Zoom vergrößern', '⌘+'], ['Schrift größer', '⌥⌘+']] as [name, keys] (name)}
        <span class="grid grid-cols-[minmax(0,1fr)_auto] gap-at-l8 px-at-l12 py-at-l4"><span>{name}</span><Kbd {keys} variant="text" /></span>
      {/each}
    </div>
    <p class={caption}>Kappen in der Übersicht der Tastenkürzel, als Text in Menüzeilen</p>
  </div>
</Specimen>

<Specimen id="atelier/table">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <Table
      caption="Nutzung der Werkzeuge in den letzten 30 Tagen"
      columns={[
        { key: 'werkzeug', label: 'Werkzeug' },
        { key: 'aufrufe', label: 'Aufrufe', numeric: true },
        { key: 'zeit', label: 'Zeit', unit: 'min', numeric: true },
        { key: 'anteil', label: 'Anteil', unit: '%', numeric: true },
      ]}
      rows={usage}
      footer={{ werkzeug: 'Summe', aufrufe: 2661, zeit: 145, anteil: 65.3 }}
    />
    <Table columns={[{ key: 'name', label: 'Name' }, { key: 'groesse', label: 'Größe', numeric: true }]} rows={[]} empty="Noch keine Exporte. Exportieren legt hier eine Zeile an." class="max-w-[28rem]" />
  </div>
</Specimen>

<Specimen id="atelier/figure">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <Figure caption="Titelbild für den Artikel Offline-Wissen" meta="1200 x 630 px">
      {#snippet cover()}<Bild bild={bildFuer('b3')} />{/snippet}
    </Figure>
    <Figure variant="rahmen" ratio="karte" caption="Vorschau im Navigator" meta="62 %">
      {#snippet cover()}<Bild bild={bildFuer('b1')} />{/snippet}
    </Figure>
    <Figure caption="Noch kein Bild gewählt" ratio="video" />
  </Grid>
</Specimen>
