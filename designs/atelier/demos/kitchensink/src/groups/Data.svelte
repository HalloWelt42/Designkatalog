<script>
  import {
    TreeView,
    DataGrid,
    IconView,
    ColumnView,
    LayerList,
    Timeline,
    Canvas,
    SelectionArea,
    ScrollArea,
    Surface,
    Grid,
    IconButton,
    Button,
    ToggleButton,
    DescriptionList,
    FileKind,
    Toast,
    Slider,
    ContextMenu,
    Segmented,
    parseZahl,
    HEADLINE,
    SELECTED,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';

  // ---------- Baum ----------
  const orte = [
    {
      id: 'kellerwolke',
      label: 'Kellerwolke',
      icon: 'cloud',
      children: [
        {
          id: 'atelier',
          label: 'Atelier',
          count: 12,
          children: [
            { id: 'projekte', label: 'Projekte', count: 5, children: [{ id: 'offline', label: 'Offline-Wissen Titelbild.atl' }, { id: 'preise', label: 'Speicherpreise Grafik.atl' }] },
            { id: 'exporte', label: 'Exporte', count: 7, children: [{ id: 'titel-jpg', label: 'Titelbild.jpg' }, { id: 'titel-png', label: 'Titelbild.png' }] },
            { id: 'leer', label: 'Vorlagen', children: [] },
          ],
        },
        { id: 'ton', label: 'Ton', children: [{ id: 'sprecher', label: 'Sprecher.wav' }, { id: 'vorspann', label: 'Vorspann.mp4' }] },
        { id: 'privat', label: 'Privat', disabled: true, reason: 'kein Zugriff' },
      ],
    },
    { id: 'rechner', label: 'Dieser Rechner', icon: 'desktop', children: [{ id: 'downloads', label: 'Downloads', count: 3, children: [{ id: 'bericht', label: 'Bericht.pdf' }, { id: 'liste', label: 'Preise.csv' }, { id: 'paket', label: 'Schriften.zip' }] }] },
  ];
  let baumWahl = $state('projekte');
  let baumOffen = $state(['kellerwolke', 'atelier', 'projekte']);
  const finde = (list, id) => {
    for (const n of list) {
      if (n.id === id) return n;
      const f = n.children && finde(n.children, id);
      if (f) return f;
    }
    return null;
  };

  // ---------- Datenraster ----------
  const monate = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  let rasterZeilen = $state(monate.flatMap((m, i) =>
    ['SSD 1 TB', 'SSD 2 TB', 'Platte 8 TB'].map((art, j) => ({
      id: `${i}-${j}`,
      monat: m,
      art,
      preis: Math.round((j === 2 ? 168 : j === 1 ? 119 : 64) * (1 + Math.sin(i * 0.7 + j) * 0.08) * 100) / 100,
      menge: 20 + ((i * 7 + j * 11) % 30),
      laden: ['Versand', 'Fachhandel', 'Markt'][(i + j) % 3],
      lager: (i * 13 + j * 5) % 90,
      notiz: i === 0 && j === 0 ? 'Preis vom Versand, gemeldet am Monatsende, mit Rabatt für die Abnahme von zehn Stück' : '',
    })),
  ));
  const rasterSpalten = [
    { key: 'monat', label: 'Monat', width: 64, sortable: true, align: 'center' },
    { key: 'art', label: 'Datenträger', width: 110, sortable: true },
    { key: 'preis', label: 'Preis €', width: 80, numeric: true, decimals: 2, sortable: true },
    { key: 'menge', label: 'Menge', width: 64, numeric: true, sortable: true, editable: true },
    { key: 'laden', label: 'Bezug', width: 104, sortable: true },
    { key: 'lager', label: 'Lager', width: 64, numeric: true, sortable: true },
    { key: 'notiz', label: 'Notiz', width: 180, editable: true },
  ];
  /** Klassen je Zelle: teure Platten fett, knappes Lager auf weicher Warn- oder Gefahrfläche */
  const rasterKlasse = (row, col) =>
    col.key === 'preis' && row.preis > 150 ? 'font-bold' : col.key === 'lager' && row.lager < 10 ? 'bg-at-gefahr-weich text-at-gefahr' : col.key === 'lager' && row.lager < 25 ? 'bg-at-warn-weich' : '';
  /** Ausrichtung je Zelle (Lage im Raster wie in einer Tabellenkalkulation), eingestellt über die Wahl über dem Raster */
  let rasterLagen = $state(/** @type {Record<string, 'left' | 'center' | 'right'>} */ ({}));
  const rasterLage = (/** @type {any} */ _row, /** @type {any} */ _col, /** @type {number} */ r, /** @type {number} */ c) => rasterLagen[`${r}-${c}`];
  const LAGEN = [
    { value: 'left', label: 'Links', icon: 'align-left' },
    { value: 'center', label: 'Mitte', icon: 'align-center' },
    { value: 'right', label: 'Rechts', icon: 'align-right' },
  ];
  const LAGE_NAMEN = { left: 'links', center: 'mittig', right: 'rechts' };
  const aktiveLage = $derived.by(() => {
    const col = rasterSpalten[rasterAktiv.c];
    return rasterLagen[`${rasterAktiv.r}-${rasterAktiv.c}`] ?? col?.align ?? (col?.numeric ? 'right' : 'left');
  });
  /** @type {any} */
  let raster;
  let rasterAktiv = $state({ r: 0, c: 0 });
  let rasterAnker = $state({ r: 0, c: 0 });
  let rasterBearbeitet = $state(/** @type {{ r: number, c: number, text: string } | null} */ (null));
  let rasterMeldung = $state('');
  function rasterUebernimm({ row, col, value }) {
    const ziel = rasterZeilen.find((z) => z.id === row.id);
    if (!ziel) return;
    if (col.numeric) {
      const n = parseZahl(value);
      if (n === null) {
        rasterMeldung = `"${value}" ist keine Zahl; ${col.label} bleibt ${ziel[col.key]}`;
        return;
      }
      ziel[col.key] = n;
    } else ziel[col.key] = value;
    rasterMeldung = `${col.label} in ${row.monat}, ${row.art} geändert`;
  }
  const zelle = (r, c) => `${String.fromCharCode(65 + c)}${r + 1}`;

  // ---------- Datenraster als Liste ----------
  const KB = 1024;
  const listeZeilen = [
    { id: 'l1', name: 'Exporte', ordner: true, geaendert: '2026-11-26 09:12', groesse: -1, art: 'Ordner' },
    { id: 'l2', name: 'Titelbild.jpg', geaendert: '2026-11-27 14:32', groesse: 1843 * KB, art: 'JPEG-Bild' },
    { id: 'l3', name: 'Titelbild.png', geaendert: '2026-11-27 14:35', groesse: 4198 * KB, art: 'PNG-Bild' },
    { id: 'l4', name: 'Offline-Wissen Titelbild.atl', geaendert: '2026-11-24 18:03', groesse: 49357 * KB, art: 'Atelier-Dokument' },
    { id: 'l5', name: 'Bericht über Speicherpreise im Herbst.pdf', geaendert: '2026-11-18 11:40', groesse: 640 * KB, art: 'PDF-Dokument' },
    { id: 'l6', name: 'Preise.csv', geaendert: '2026-11-20 08:15', groesse: 12 * KB, art: 'CSV-Tabelle' },
    { id: 'l7', name: 'Sprecher.wav', geaendert: '2026-11-21 16:48', groesse: 12697 * KB, art: 'WAV-Ton' },
    { id: 'l8', name: 'Vorspann.mp4', geaendert: '2026-11-22 10:05', groesse: 88064 * KB, art: 'MP4-Film' },
    { id: 'l9', name: 'gestaltung.toml', geaendert: '2026-11-25 13:27', groesse: 2 * KB, art: 'TOML-Text' },
    { id: 'l10', name: 'Schriften.zip', geaendert: '2026-11-19 09:58', groesse: 3277 * KB, art: 'ZIP-Archiv' },
    { id: 'l11', name: 'Vorlagen', ordner: true, geaendert: '2026-11-12 15:20', groesse: -1, art: 'Ordner' },
  ];
  /** Eigene Ordnung je Spalte (compare): Ordner stehen in beiden Richtungen oben, dann der Wert der Spalte */
  const ordnerOben = (/** @type {string} */ key) => (/** @type {any} */ a, /** @type {any} */ b, /** @type {'asc' | 'desc'} */ dir) => {
    const x = a[key];
    const y = b[key];
    const wert = typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'de');
    return Number(!!b.ordner) - Number(!!a.ordner) || (dir === 'asc' ? wert : -wert);
  };
  const listeSpalten = [
    { key: 'name', label: 'Name', width: 200, grow: true, sortable: true, compare: ordnerOben('name') },
    { key: 'geaendert', label: 'Geändert', width: 124, sortable: true, compare: ordnerOben('geaendert') },
    { key: 'groesse', label: 'Größe', width: 84, numeric: true, sortable: true, compare: ordnerOben('groesse') },
    { key: 'art', label: 'Art', width: 120, sortable: true, compare: ordnerOben('art') },
  ];
  const groesse = (b) => (b < 0 ? '-' : b < 1024 * KB ? `${Math.max(1, Math.round(b / KB)).toLocaleString('de-DE')} KB` : `${(b / KB / KB).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB`);
  const zeit = (t) => `${t.slice(8, 10)}.${t.slice(5, 7)}.${t.slice(0, 4)} ${t.slice(11)}`;
  let listeWahl = $state(['l4', 'l6']);
  let listeSort = $state({ key: 'name', dir: 'asc' });
  let listeOffen = $state('');
  let rasterSort = $state(null);
  let rasterInfo = $state({ anzahl: 1, summe: 0, zahlen: 0, name: 'A1' });
  function rasterWahl({ range, cells }) {
    const zahlen = cells.filter((c) => typeof c === 'number');
    const a = `${String.fromCharCode(65 + range.c0)}${range.r0 + 1}`;
    const b = `${String.fromCharCode(65 + range.c1)}${range.r1 + 1}`;
    rasterInfo = { anzahl: cells.length, summe: zahlen.reduce((x, y) => x + y, 0), zahlen: zahlen.length, name: a === b ? a : `${a}:${b}` };
  }

  // ---------- Symbolansicht ----------
  const dateien = [
    { id: 'f1', label: 'Titelbild.jpg', art: 'bild', bild: 'b3', meta: '1,8 MB' },
    { id: 'f2', label: 'Lesesaal.jpg', art: 'bild', bild: 'b1', meta: '2,1 MB' },
    { id: 'f3', label: 'Werkstatt.png', art: 'bild', bild: 'b4', meta: '4,6 MB' },
    { id: 'f4', label: 'Offline-Wissen Titelbild.atl', art: 'bild', bild: 'n9', meta: '48,2 MB' },
    { id: 'f5', label: 'Exporte', art: 'ordner', meta: '7 Objekte' },
    { id: 'f6', label: 'Sprecher.wav', meta: '12,4 MB' },
    { id: 'f7', label: 'Vorspann.mp4', meta: '86 MB' },
    { id: 'f8', label: 'Bericht über Speicherpreise im Herbst.pdf', meta: '640 KB' },
    { id: 'f9', label: 'Preise.csv', meta: '12 KB' },
    { id: 'f10', label: 'gestaltung.toml', meta: '2 KB' },
    { id: 'f11', label: 'Schriften.zip', meta: '3,2 MB' },
    { id: 'f12', label: 'Notiz', meta: '1 KB' },
  ];
  let symbolWahl = $state(['f1', 'f3']);
  let kachel = $state(88);
  let geoeffnet = $state('');

  // ---------- Spaltenansicht ----------
  const spaltenWurzel = [
    {
      id: 'c-atelier',
      label: 'Atelier',
      children: [
        { id: 'c-projekte', label: 'Projekte', children: [{ id: 'c-offline', label: 'Offline-Wissen Titelbild.atl', meta: '48 MB' }, { id: 'c-preise', label: 'Speicherpreise Grafik.atl', meta: '31 MB' }] },
        { id: 'c-exporte', label: 'Exporte', children: [{ id: 'c-titel', label: 'Titelbild.jpg', meta: '1,8 MB' }, { id: 'c-titel-png', label: 'Titelbild.png', meta: '4,1 MB' }, { id: 'c-bericht', label: 'Bericht.pdf', meta: '640 KB' }] },
        { id: 'c-vorlagen', label: 'Vorlagen', children: [] },
      ],
    },
    { id: 'c-ton', label: 'Ton', children: [{ id: 'c-sprecher', label: 'Sprecher.wav', meta: '12 MB' }] },
    { id: 'c-downloads', label: 'Downloads', children: [{ id: 'c-zip', label: 'Schriften.zip', meta: '3 MB' }] },
    { id: 'c-notiz', label: 'Notiz.md', meta: '1 KB' },
  ];
  let spaltenPfad = $state(['c-atelier', 'c-exporte', 'c-titel']);
  let spaltenWahl = $state(['c-titel', 'c-bericht']);

  // ---------- Ebenenliste ----------
  let ebenen = $state([
    { id: 'text', name: 'Offline wissen', kind: 'text', visible: true, blend: 'normal', opacity: 100, fill: 100 },
    { id: 'pfeil', name: 'Pfeil', kind: 'form', icon: 'arrow-right-long', visible: true, blend: 'normal', opacity: 100, fill: 100 },
    { id: 'weich', name: 'Weichzeichnen (Gauß)', kind: 'filter', icon: 'droplet-slash', visible: true, blend: 'normal', opacity: 80, fill: 100, mask: 'Hintergrund weich' },
    { id: 'licht', name: 'Licht', kind: 'einstellung', icon: 'sun', visible: true, blend: 'normal', opacity: 100, fill: 100, mask: 'Buch' },
    { id: 'farbe', name: 'Farbe', kind: 'einstellung', icon: 'droplet', visible: false, blend: 'farbe', opacity: 100, fill: 100 },
    { id: 'buch', name: 'Buch', kind: 'bild', bild: 'b3', visible: true, blend: 'normal', opacity: 100, fill: 100, mask: 'Buch' },
    { id: 'grund', name: 'Hintergrund (Original)', kind: 'bild', bild: 'n9', visible: true, blend: 'normal', opacity: 100, fill: 100, lock: { alles: true } },
  ]);
  let ebenenWahl = $state(['buch']);
  let ebenenMeldung = $state('');
  let ladend = $state(false);

  // ---------- Zeitleiste ----------
  const welle = (seed, n) => Array.from({ length: n }, (_, i) => Math.max(0.08, Math.abs(Math.sin(i * 0.37 + seed) * Math.cos(i * 0.11 + seed * 2))));
  let spuren = $state([
    { id: 'bild', name: 'Bild', kind: 'bild', mute: false, solo: false, clips: [{ id: 'k1', name: 'Vorspann', start: 0, length: 8 }, { id: 'k2', name: 'Lesesaal', start: 8, length: 14 }, { id: 'k3', name: 'Werkstatt', start: 22, length: 10 }] },
    { id: 'sprecher', name: 'Sprecher', kind: 'ton', mute: false, solo: false, volume: 80, clips: [{ id: 'k4', name: 'Sprecher.wav', start: 2, length: 18, wave: welle(1, 90) }, { id: 'k5', name: 'Nachsatz', start: 23, length: 7, wave: welle(3, 36) }] },
    { id: 'musik', name: 'Musik', kind: 'ton', mute: true, solo: false, volume: 45, clips: [{ id: 'k6', name: 'Grundton', start: 0, length: 36, wave: welle(5, 160) }] },
    { id: 'titel', name: 'Titel', kind: 'text', mute: false, solo: false, clips: [{ id: 'k7', name: 'Offline wissen', start: 1, length: 5 }] },
  ]);
  let kopf = $state(12.4);
  let zeitZoom = $state(1);
  let clipWahl = $state('k4');
  let folgen = $state(true);
  let spielt = $state(false);
  let clipRechts = $state('');
  let clipBefehl = $state('');
  /** Rechtsklick traf einen Clip (onclipcontext kam vor dem Öffnen); sonst gilt das Menü der Zeitleiste allein */
  let clipFrisch = false;
  // Das Kontextmenü um die Zeitleiste nennt den Clip unter dem Zeiger: onclipcontext kommt vor dem Öffnen an
  const clipKontext = $derived([
    { type: 'header', label: clipRechts ? `Clip: ${clipRechts}` : 'Zeitleiste' },
    { id: 'teilen', label: 'Am Kopf teilen', icon: 'scissors', shortcut: '⌘T' },
    { id: 'loeschen', label: 'Clip löschen', icon: 'trash-can', shortcut: '⌫', disabled: !clipRechts, reason: 'Kein Clip unter dem Zeiger' },
  ]);
  $effect(() => {
    if (!spielt) return;
    let vorher = performance.now();
    let id = requestAnimationFrame(function schritt(jetzt) {
      kopf = Math.min(40, kopf + (jetzt - vorher) / 1000);
      vorher = jetzt;
      if (kopf >= 40) spielt = false;
      else id = requestAnimationFrame(schritt);
    });
    return () => cancelAnimationFrame(id);
  });

  // ---------- Arbeitsfläche ----------
  let flaecheZoom = $state(0.5);
  let auswahl = $state({ x: 430, y: 300, w: 430, h: 214 });
  let werkzeug = $state('auswahl');
  let rasterAn = $state(false);
  /** @type {any} */
  let flaeche;
  let ursprung = $state({ x: 0, y: 0 });
  let ausschnitt = $state({ x: 0, y: 0, w: 0, h: 0 });
  let drehung = $state(0);

  // ---------- Mehrfachauswahl ----------
  const varianten = [
    { id: 'v1', label: 'Variante 1', bild: 'b3' },
    { id: 'v2', label: 'Variante 2', bild: 'b1' },
    { id: 'v3', label: 'Variante 3', bild: 'b4' },
    { id: 'v4', label: 'Variante 4', bild: 'n9' },
    { id: 'v5', label: 'Variante 5', bild: 'b2' },
    { id: 'v6', label: 'Variante 6', bild: 'b5' },
    { id: 'v7', label: 'Variante 7', bild: 'm5' },
    { id: 'v8', label: 'Variante 8', bild: 'b6' },
  ];
  let variantenWahl = $state(['v2']);
</script>

<Specimen id="atelier/tree-view">
  <Grid cols={{ base: 1, '@xl': 2 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <TreeView nodes={orte} label="Orte" bind:selected={baumWahl} bind:expanded={baumOffen} scroll class="w-[calc(16rem*var(--at-faktor))] max-w-full" />
      <p class={caption}>Gewählt: {finde(orte, baumWahl)?.label ?? 'nichts'} · Pfeile wandern, rechts und links klappen</p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Bündig in einer Tafel</p>
      <Surface class="w-at-tafel max-w-full px-at-l2 py-at-l4">
        <TreeView bare label="Dateien" nodes={[{ id: 'src', label: 'src', children: [{ id: 'app', label: 'App.svelte' }, { id: 'werk', label: 'werkbank.css' }, { id: 'daten', label: 'daten.json' }] }, { id: 'readme', label: 'LIESMICH.md' }]} expanded={['src']} selected="werk" />
      </Surface>
      <p class={HEADLINE}>Zahl als Marke, Symbole regular</p>
      <Surface class="w-at-tafel max-w-full px-at-l2 py-at-l4">
        <TreeView
          bare
          countBoxed
          label="Postfächer"
          nodes={[
            { id: 'eingang', label: 'Eingang', icon: 'envelope', iconVariant: 'regular', count: 12 },
            { id: 'markiert', label: 'Markiert', icon: 'star', iconVariant: 'regular', count: 3 },
            { id: 'entwuerfe', label: 'Entwürfe', icon: 'file-lines', iconVariant: 'regular', count: 1 },
            { id: 'archiv', label: 'Archiv', icon: 'box-archive' },
          ]}
          selected="eingang"
        />
      </Surface>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/data-grid">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <p class={HEADLINE}>Zellen wählen und bearbeiten</p>
      <div class="flex flex-wrap items-center gap-at-l6">
        <Button size="sm" onclick={() => ((rasterAnker = { r: 4, c: 2 }), (rasterAktiv = { r: 4, c: 2 }))}>Gehe zu C5</Button>
        <Button size="sm" onclick={() => ((rasterAnker = { r: 0, c: 2 }), (rasterAktiv = { r: 11, c: 3 }))}>Wähle C1:D12</Button>
        <Button size="sm" icon="pen" onclick={() => raster.edit(rasterAktiv.r, 6)}>Notiz bearbeiten</Button>
        <Segmented options={LAGEN} value={aktiveLage} onchange={(v) => (rasterLagen[`${rasterAktiv.r}-${rasterAktiv.c}`] = /** @type {any} */ (v))} label="Ausrichtung der aktiven Zelle" iconOnly />
        <span class={caption}>{zelle(rasterAktiv.r, rasterAktiv.c)} {LAGE_NAMEN[aktiveLage]}</span>
      </div>
      <DataGrid
        bind:this={raster}
        columns={rasterSpalten}
        rows={rasterZeilen}
        bind:sort={rasterSort}
        bind:active={rasterAktiv}
        bind:anchor={rasterAnker}
        bind:editing={rasterBearbeitet}
        cellClass={rasterKlasse}
        cellAlign={rasterLage}
        onedit={rasterUebernimm}
        label="Speicherpreise"
        onselection={rasterWahl}
        class="h-[calc(15rem*var(--at-faktor))] max-w-[44rem]"
      />
      <p class="flex h-at-status max-w-[44rem] items-center gap-at-l10 overflow-hidden bg-at-leiste px-at-l10 text-at-status whitespace-nowrap text-at-text-2 shadow-[0_0_0_1px_var(--at-rand)]">
        <span class="font-at-zahl text-at-text">{rasterInfo.name}</span>
        {#if rasterBearbeitet}
          <span>Bearbeiten <span class="font-at-zahl text-at-text">{zelle(rasterBearbeitet.r, rasterBearbeitet.c)}</span>: <span class="text-at-text">{rasterBearbeitet.text || 'leer'}</span></span>
        {:else}
          <span>Anzahl <span class="font-at-zahl text-at-text">{rasterInfo.anzahl}</span></span>
          <span>Summe <span class="font-at-zahl text-at-text">{rasterInfo.zahlen ? rasterInfo.summe.toLocaleString('de-DE', { maximumFractionDigits: 2 }) : '-'}</span></span>
          <span>Sortiert <span class="text-at-text">{rasterSort ? `${rasterSpalten.find((c) => c.key === rasterSort.key)?.label}, ${rasterSort.dir === 'asc' ? 'aufsteigend' : 'absteigend'}` : 'nicht'}</span></span>
        {/if}
        {#if rasterMeldung}<span class="min-w-0 truncate">{rasterMeldung}</span>{/if}
      </p>
      <p class={caption}>Kopf klicken sortiert, Griff zieht die Breite, Umschalt erweitert die Wahl; Menge und Notiz: F2, Enter, Doppelklick oder Tippen bearbeitet (das Feld rollt ans Ende), Enter und Tab übernehmen, Esc verwirft; Ausrichtung je Zelle (cellAlign) über die Wahl oben</p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <p class={HEADLINE}>Zeilen wie eine Dateiliste</p>
      <DataGrid
        mode="row"
        columns={listeSpalten}
        rows={listeZeilen}
        bind:selected={listeWahl}
        bind:sort={listeSort}
        label="Inhalt von Exporte"
        onopen={(id) => (listeOffen = listeZeilen.find((z) => z.id === id)?.name ?? '')}
        cellClass={(row, col) => (col.key === 'geaendert' ? 'font-at-zahl text-at-status text-at-text-2' : col.key === 'art' ? 'text-at-status text-at-text-2' : '')}
        class="h-[calc(17rem*var(--at-faktor))] max-w-[44rem]"
      >
        {#snippet cell({ row, col, text })}
          {#if col.key === 'name'}
            <span class="flex min-w-0 items-center gap-at-l6"><FileKind name={row.name} art={row.ordner ? 'ordner' : undefined} iconOnly /><span class="min-w-0 truncate">{row.name}</span></span>
          {:else if col.key === 'groesse'}
            {groesse(row.groesse)}
          {:else if col.key === 'geaendert'}
            {zeit(row.geaendert)}
          {:else}
            {text}
          {/if}
        {/snippet}
      </DataGrid>
      <p class={caption}>{listeWahl.length} gewählt{listeOffen ? ` · geöffnet: ${listeOffen}` : ''} · Befehlstaste und Umschalt wählen mehrere, unter den Zeilen aufziehen, Enter öffnet · Ordner bleiben beim Sortieren oben (compare)</p>
      <DataGrid mode="row" columns={listeSpalten} rows={[]} label="Leerer Ordner" empty="Der Ordner ist leer." class="max-w-[44rem]" />
    </div>
  </div>
</Specimen>

<Specimen id="atelier/icon-view">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
    <div class="flex max-w-[28rem] items-center gap-at-l8">
      <span class="text-at-status text-at-text-2">Kachelgröße</span>
      <Slider label="Kachelgröße" bind:value={kachel} min={64} max={160} step={8} vorgabe={88} unit="px" class="min-w-0 flex-1" />
      <span class="font-at-zahl text-at-status whitespace-nowrap text-at-text">{kachel} px</span>
    </div>
    <IconView items={dateien} size={kachel} bind:selected={symbolWahl} label="Inhalt von Exporte" onopen={(id) => (geoeffnet = dateien.find((d) => d.id === id)?.label ?? '')}>
      {#snippet thumb(item)}<Bild bild={bildFuer(item.bild)} />{/snippet}
    </IconView>
    <p class={caption}>{symbolWahl.length} gewählt{geoeffnet ? ` · geöffnet: ${geoeffnet}` : ''} · Befehlstaste und Umschalt wählen mehrere, auf freier Fläche aufziehen</p>
    <IconView items={[]} label="Leerer Ordner" class="max-w-[28rem]" />
  </div>
</Specimen>

<Specimen id="atelier/column-view">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
    <ColumnView root={spaltenWurzel} bind:path={spaltenPfad} label="Orte" class="h-[calc(12rem*var(--at-faktor))]">
      {#snippet preview(node)}
        {#if node.label.endsWith('.jpg') || node.label.endsWith('.png')}
          <div class="aspect-[1200/630] overflow-hidden border border-at-rand"><Bild bild={bildFuer('b3')} class="size-full object-cover" /></div>
        {/if}
        <p class="flex items-center gap-at-l6 font-semibold"><FileKind name={node.label} iconOnly />{node.label}</p>
        <DescriptionList items={[{ term: 'Größe', value: node.meta ?? '-' }, { term: 'Geändert', value: 'heute 14:32', numeric: true }]} />
      {/snippet}
    </ColumnView>
    <p class={caption}>Pfad: {spaltenPfad.length} Stufen · rechts öffnet, links geht zurück</p>
    <p class={HEADLINE}>Mehrfachauswahl</p>
    <ColumnView root={spaltenWurzel} path={['c-atelier', 'c-exporte', 'c-titel']} multiple bind:selected={spaltenWahl} label="Orte mit Mehrfachauswahl" class="h-[calc(9rem*var(--at-faktor))]" />
    <p class={caption}>{spaltenWahl.length} gewählt · Befehlstaste und Umschalt wählen mehrere, Befehlstaste-A die ganze Spalte</p>
  </div>
</Specimen>

<Specimen id="atelier/layer-list">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={12}>
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      {#if ladend}
        <p class={caption}>lädt</p>
      {:else}
        <LayerList bind:layers={ebenen} bind:selected={ebenenWahl} onmessage={(t) => (ebenenMeldung = t)}>
          {#snippet preview(layer)}<Bild bild={bildFuer(layer.bild)} />{/snippet}
        </LayerList>
      {/if}
    </Surface>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6">
      <p class={caption}>Gewählt: {ebenen.filter((l) => ebenenWahl.includes(l.id)).map((l) => l.name).join(', ') || 'keine'}</p>
      <p class={caption}>Befehlstaste und Umschalt wählen mehrere, Ziehen ordnet um, Wahltaste mit Pfeil verschiebt, Entf löscht</p>
      {#if ebenenMeldung}<Toast tone="warn" title="Nicht verschoben" text={ebenenMeldung} onclose={() => (ebenenMeldung = '')} />{/if}
      <p class={HEADLINE}>Ohne Kopf und Fuß, nichts gewählt</p>
      <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
        <LayerList head={false} foot={false} layers={[{ id: 'a', name: 'Offline wissen', kind: 'text' }, { id: 'b', name: 'Grundton', kind: 'gruppe' }, { id: 'c', name: 'Musik', kind: 'einstellung', depth: 1, visible: false }]} />
      </Surface>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/timeline">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
    <div class="flex flex-wrap items-center gap-at-l6">
      <ToggleButton bind:pressed={spielt} icon={spielt ? 'pause' : 'play'}>{spielt ? 'Anhalten' : 'Abspielen'}</ToggleButton>
      <ToggleButton bind:pressed={folgen} icon="arrows-left-right">Sicht folgt dem Kopf</ToggleButton>
      <Button size="sm" onclick={() => (kopf = 0)}>Zum Anfang</Button>
    </div>
    <ContextMenu items={clipKontext} label="Zeitleiste" onopen={() => (clipFrisch ? (clipFrisch = false) : (clipRechts = ''))} onselect={(e) => (clipBefehl = e.label ?? '')}>
      <Timeline
        bind:tracks={spuren}
        duration={40}
        bind:playhead={kopf}
        bind:zoom={zeitZoom}
        bind:selected={clipWahl}
        follow={folgen}
        onclipcontext={(id) => ((clipFrisch = true), (clipRechts = spuren.flatMap((t) => t.clips).find((c) => c.id === id)?.name ?? ''))}
        class="max-h-[calc(15rem*var(--at-faktor))]"
      />
    </ContextMenu>
    <p class={caption}>
      Kopf bei <span class="font-at-zahl">{kopf.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s</span> · Zoom <span class="font-at-zahl">{Math.round(zeitZoom * 100)} %</span> ·
      gewählt: {spuren.flatMap((t) => t.clips).find((c) => c.id === clipWahl)?.name ?? 'nichts'}{clipRechts ? ` · Rechtsklick auf ${clipRechts}` : ''}{clipBefehl ? ` · Menü: ${clipBefehl}` : ''} · Achse klicken oder ziehen setzt den Kopf
    </p>
  </div>
</Specimen>

<Specimen id="atelier/canvas">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
    <div class="flex flex-wrap items-center gap-at-l6">
      <ToggleButton pressed={werkzeug === 'auswahl'} onchange={(v) => (werkzeug = v ? 'auswahl' : 'verschieben')} icon="crop-simple">Rechteckauswahl</ToggleButton>
      <ToggleButton bind:pressed={rasterAn} icon="border-all">Raster</ToggleButton>
      <IconButton label="Verkleinern" icon="magnifying-glass-minus" shortcut="⌘-" onclick={() => (flaecheZoom = Math.max(0.1, Math.round((flaecheZoom - 0.1) * 100) / 100))} />
      <IconButton label="Vergrößern" icon="magnifying-glass-plus" shortcut="⌘+" onclick={() => (flaecheZoom = Math.min(4, Math.round((flaecheZoom + 0.1) * 100) / 100))} />
      <Button size="sm" onclick={() => flaeche.einpassen()}>Einpassen</Button>
      <span class="font-at-zahl text-at-status text-at-text-2">{Math.round(flaecheZoom * 100)} %</span>
      <span class="ml-at-l8 flex items-center gap-at-l6 whitespace-nowrap">
        <span class="text-at-status text-at-text-2">Drehung</span>
        <Slider label="Drehung des Rahmens" bind:value={drehung} min={-45} max={45} vorgabe={0} unit="°" length="kurz" disabled={werkzeug === 'auswahl'} reason="Nur mit Verschieben" />
        <span class="font-at-zahl text-at-status text-at-text-2">{drehung}°</span>
      </span>
    </div>
    <Canvas
      bind:this={flaeche}
      bind:zoom={flaecheZoom}
      bind:selection={auswahl}
      tool={werkzeug}
      grid={rasterAn}
      bind:origin={ursprung}
      bind:viewport={ausschnitt}
      frame={werkzeug === 'auswahl' ? null : { x: 492, y: 300, w: 430, h: 214, rotate: drehung }}
      guides={{ x: [600], y: [] }}
      smart={werkzeug === 'auswahl' ? [] : [{ y: 500, label: 'Mitte' }, { x: 922, y: 400, label: '142 px' }, { x: 707, y: 560, label: '430 x 214 px', line: false }]}
      hint={werkzeug === 'auswahl' ? 'Ziehen wählt ein Rechteck, Esc hebt die Auswahl auf' : undefined}
      class="h-[calc(22rem*var(--at-faktor))] shadow-[0_0_0_1px_var(--at-rand)]"
    >
      {#snippet bild()}<Bild bild={bildFuer('b3')} eager />{/snippet}
    </Canvas>
    <p class={caption}>
      Auswahl: {auswahl ? `${auswahl.w} x ${auswahl.h} px bei ${auswahl.x}, ${auswahl.y}` : 'keine'} · Ursprung <span class="font-at-zahl">{ursprung.x}, {ursprung.y}</span> · sichtbar
      <span class="font-at-zahl">{Math.round(ausschnitt.x)}, {Math.round(ausschnitt.y)}, {Math.round(ausschnitt.w)} x {Math.round(ausschnitt.h)} px</span> · Befehlstaste mit Rad zoomt
    </p>
    <p class={HEADLINE}>Lage über class: absolut in einer Hülle, gedrehter Rahmen, Maßschild ohne Linie</p>
    <div class="relative h-[calc(10rem*var(--at-faktor))] max-w-[28rem] shadow-[0_0_0_1px_var(--at-rand)]">
      <Canvas
        zoom={0.2}
        fit={false}
        frame={{ x: 600, y: 230, w: 300, h: 200, rotate: 12 }}
        smart={[{ x: 750, y: 540, label: 'B 300 px', line: false }]}
        label="Kleine Arbeitsfläche"
        class="absolute inset-0"
      >
        {#snippet bild()}<Bild bild={bildFuer('b1')} />{/snippet}
      </Canvas>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/selection">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
    <SelectionArea items={varianten} bind:selected={variantenWahl} label="Varianten" class="grid grid-cols-[repeat(auto-fill,minmax(calc(9rem*var(--at-faktor)),1fr))] gap-at-l8 bg-at-flaeche p-at-l12 shadow-[0_0_0_1px_var(--at-rand)]">
      {#snippet item({ item, selected })}
        <div class={['relative p-at-l3', selected ? SELECTED : 'hover:bg-at-hover']}>
          <div class="pointer-events-none aspect-video overflow-hidden border border-at-rand"><Bild bild={bildFuer(item.bild)} class="size-full object-cover" /></div>
          <span class={['absolute bottom-at-l6 left-at-l6 px-at-l4 font-at-zahl text-at-einheit', selected ? 'bg-at-akzent-flaeche text-at-auf-akzent' : 'bg-[rgba(0,0,0,0.65)] text-at-auf-farbe']}>{item.label.replace('Variante ', '')}</span>
        </div>
      {/snippet}
    </SelectionArea>
    <p class={caption}>{variantenWahl.length} von {varianten.length} gewählt · auf freier Fläche aufziehen, Befehlstaste-A wählt alles, Esc hebt auf</p>
  </div>
</Specimen>

<Specimen id="atelier/scrollbars">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Senkrecht</p>
      <ScrollArea label="Verlauf" class="h-[calc(9rem*var(--at-faktor))] border border-at-rand bg-at-feld">
        {#each Array(16) as _, i (i)}<p class="flex h-at-zeile items-center px-at-l8 shadow-[inset_0_-1px_0_var(--at-rand)]">Schritt {i + 1}</p>{/each}
      </ScrollArea>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Beide Richtungen</p>
      <ScrollArea axis="both" label="Großes Bild" class="h-[calc(9rem*var(--at-faktor))] border border-at-rand bg-at-grund">
        <div class="h-[24rem] w-[40rem] p-at-l12"><div class="size-full overflow-hidden"><Bild bild={bildFuer('b1')} class="size-full object-cover" /></div></div>
      </ScrollArea>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Ausgeblendet (Werkzeugspalte)</p>
      <ScrollArea variant="versteckt" label="Werkzeuge" class="h-[calc(9rem*var(--at-faktor))] w-at-spalte bg-at-leiste shadow-[0_0_0_1px_var(--at-rand)]">
        <div class="flex flex-col items-center gap-px py-at-l4">
          {#each [['arrows-up-down-left-right', 'Verschieben'], ['draw-polygon', 'Lasso'], ['crop-simple', 'Zuschneiden'], ['eye-dropper', 'Pipette'], ['paintbrush', 'Pinsel'], ['stamp', 'Stempel'], ['eraser', 'Radierer'], ['fill-drip', 'Verlauf und Muster'], ['font', 'Text'], ['shapes', 'Form'], ['hand', 'Hand'], ['magnifying-glass', 'Zoom']] as [icon, name] (icon)}
            <IconButton label={name} {icon} size="lg" />
          {/each}
        </div>
      </ScrollArea>
    </div>
  </Grid>
</Specimen>
