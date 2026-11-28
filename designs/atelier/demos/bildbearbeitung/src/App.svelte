<script>
  // Bildbearbeitung "Werkbank" (Vorgabe 3.1 und 5.2): Menüleiste mit Zustand und Hauptknopf, Optionsleiste des
  // Werkzeugs, Werkzeugpalette mit Farbpaar, Dokumentreiter, Lineale mit Hilfslinien um die Arbeitsfläche mit dem
  // Bild aus Ebenen, Tafelspalte mit Navigator, Histogramm, Info, Eigenschaften, Korrekturen, Ebenen und Verlauf,
  // Statuszeile. Ansichten über ?seite= (start, ebene&id=, raster, menue&id=, kontext&id=flaeche|ebene).
  import { tick, untrack } from 'svelte';
  import { DemoKit, prefs, setTheme, stepScale } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    MenuBar,
    ToolPalette,
    ColorPair,
    DocumentTabs,
    RulerFrame,
    Canvas,
    ContextMenu,
    PanelDock,
    Panel,
    Adjustments,
    LayerList,
    ListGroup,
    Histogram,
    DescriptionList,
    ColorPicker,
    ColorSwatch,
    Swatches,
    StatusBar,
    StatusItem,
    StatusDot,
    NumberField,
    Badge,
    Button,
    Dialog,
    FormTable,
    FormRow,
    Select,
    SliderRow,
    Dimensions,
    TextInput,
    ShortcutList,
    ToastStack,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { WERKZEUGE, KORREKTUREN, KUERZEL } from './data.js';
  import { route, navigate, startRouter } from './lib/router.svelte.js';
  import {
    wb,
    dok,
    ebene,
    melde,
    toast,
    neueEbene,
    neueEinstellung,
    duplizieren,
    loeschen,
    sichtbarkeit,
    ordnen,
    versetze,
    allesWaehlen,
    auswahlAufheben,
    zurueck,
    vor,
    kannZurueck,
    kannVor,
    zurueckName,
    vorName,
    speichern,
    schliessen,
    oeffnen,
    spiegeln,
  } from './lib/werkbank.svelte.js';
  import { standVon, merke, springe } from './lib/verlauf.js';
  import { ergaenze } from './lib/korrektur.js';
  import { kastenVon, trefferBei } from './lib/geometrie.js';
  import { stapel, farbeFuer } from './lib/zeichnung.js';
  import { probe, ladeProbe, farbeBei, histogramm, hexVon } from './lib/bildanalyse.svelte.js';
  import { ausgeben } from './lib/ausgabe.js';
  import Dokument from './parts/Dokument.svelte';
  import Navigator from './parts/Navigator.svelte';
  import Optionen from './parts/Optionen.svelte';
  import Eigenschaften from './parts/Eigenschaften.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'bildbearbeitung' }))];

  $effect(() => untrack(startRouter));

  const d = $derived(dok());
  const e = $derived(ebene());
  const pixelEbene = $derived(!!e && e.kind !== 'einstellung' && e.kind !== 'gruppe');

  // Schrift geladen: Textebenen neu messen
  let schriftStand = $state(0);
  $effect(() => {
    document.fonts?.ready.then(() => schriftStand++);
  });

  // Neue Einstellungsebenen aus dem Ebenenfuß bekommen die Werte ihrer Art
  $effect(() => {
    for (const x of d.ebenen) if (x.kind === 'einstellung' && !x.art) ergaenze(x);
  });

  // ---------- Verlauf: jeder neue Stand wird nach kurzer Ruhe ein Schritt ----------
  $effect(() => {
    const doc = d;
    const stand = standVon(doc);
    const v = doc.verlauf;
    if (stand === v.schritte[v.index].stand) return;
    const t = setTimeout(() => {
      const jetzt = standVon(doc);
      if (jetzt !== v.schritte[v.index].stand) merke(v, jetzt);
    }, 400);
    return () => clearTimeout(t);
  });
  const geaendert = (/** @type {any} */ doc) => doc.verlauf.schritte[doc.verlauf.index].id !== (doc.gesichertId ?? doc.verlauf.schritte[0].id);
  function sichern() {
    d.gesichertId = d.verlauf.schritte[d.verlauf.index].id;
    speichern();
  }

  // ---------- Ansichten aus der Adresse ----------
  const MENUE_ID = { datei: 'Datei', bearbeiten: 'Bearbeiten', bild: 'Bild', ebene: 'Ebene', auswahl: 'Auswahl', korrekturen: 'Korrekturen', ansicht: 'Ansicht', fenster: 'Fenster', hilfe: 'Hilfe' };
  let menueOffen = $state(/** @type {string | null} */ (null));
  /** @type {HTMLDivElement | undefined} */
  let flaecheRegion = $state();
  /** @type {HTMLDivElement | undefined} */
  let ebenenRegion = $state();
  /** @type {any} */
  let flaecheKontext = $state();
  /** @type {any} */
  let ebenenKontext = $state();

  $effect(() => {
    void route.stand;
    untrack(() => anwenden(route.page, route.id));
  });

  /** @param {string} seite @param {string} id */
  async function anwenden(seite, id) {
    if (seite === 'ebene') {
      const doc = wb.dokumente.find((x) => x.ebenen.some((/** @type {any} */ l) => l.id === id));
      if (!doc) return;
      oeffnen(doc.id);
      if (doc.auswahl.at(-1) !== id) doc.auswahl = [id];
      wb.tafelMitte = 'eigenschaften';
      wb.tafelUnten = 'ebenen';
    } else if (seite === 'raster') {
      wb.ansicht.raster = true;
    } else if (seite === 'menue') {
      await tick();
      menueOffen = MENUE_ID[/** @type {keyof typeof MENUE_ID} */ (id)] ?? 'Ansicht';
    } else if (seite === 'kontext') {
      // Kontextmenü aus dem Programm an einem Punkt des Bildes (Fläche) oder der gewählten Ebenenzeile
      await new Promise((r) => setTimeout(r, 300));
      const ziel = id === 'ebene' ? ebenenRegion?.querySelector('[role="option"][aria-selected="true"]') : flaecheRegion?.querySelector('[data-el="atelier/bildbearbeitung-dokument"]');
      const r = ziel?.getBoundingClientRect();
      if (!r) return;
      const punkt = id === 'ebene' ? { x: r.left + r.width * 0.45, y: r.top + r.height / 2 } : { x: r.left + r.width * 0.42, y: r.top + r.height * 0.55 };
      (id === 'ebene' ? ebenenKontext : flaecheKontext)?.openAt(punkt);
    } else if (seite === 'start') {
      const erstes = wb.dokumente[0];
      oeffnen(erstes.id);
      if (erstes.auswahl.join() !== 'titel') erstes.auswahl = ['titel'];
      if (wb.ansicht.raster) wb.ansicht.raster = false;
    }
  }

  // Wahl einer anderen Ebene ist eine eigene Ansicht (Zurück führt zur vorigen Ebene)
  let ersteWahl = true;
  $effect(() => {
    const id = d.auswahl.at(-1);
    if (ersteWahl) {
      ersteWahl = false;
      return;
    }
    if (!id) return;
    untrack(() => {
      if (route.page === 'ebene' && route.id === id) return;
      if (route.page === 'start' && id === 'titel' && d.id === wb.dokumente[0].id) return;
      navigate({ seite: 'ebene', id });
    });
  });

  // ---------- Arbeitsfläche, Zoom, Ausschnitt ----------
  /** @type {any} */
  let leinwand = $state();
  /** @type {HTMLDivElement | undefined} */
  let bereich = $state();
  let ursprung = $state({ x: 0, y: 0 });
  let sicht = $state({ x: 0, y: 0, w: 1, h: 1 });
  const STUFEN = [0.05, 0.1, 0.25, 0.33, 0.5, 0.62, 0.75, 1, 1.5, 2, 3, 4, 8];

  const flaeche = () => /** @type {HTMLElement | null | undefined} */ (bereich?.querySelector('[data-el="atelier/canvas"]'));

  /** Bildpunkt in die Mitte der Arbeitsfläche holen (Ausschnitt aus bind:viewport der Arbeitsfläche) @param {{ x: number, y: number }} p */
  function zeige(p) {
    const f = flaeche();
    if (!f) return;
    f.scrollLeft += (p.x - (sicht.x + sicht.w / 2)) * d.zoom;
    f.scrollTop += (p.y - (sicht.y + sicht.h / 2)) * d.zoom;
  }
  /** Zoom setzen und die Mitte (oder einen Punkt) halten @param {number} z @param {{ x: number, y: number }} [um] */
  async function zoomAuf(z, um) {
    const mitte = um ?? { x: sicht.x + sicht.w / 2, y: sicht.y + sicht.h / 2 };
    d.zoom = Math.min(8, Math.max(0.05, Math.round(z * 100) / 100));
    // die Arbeitsfläche misst ihren Ausschnitt im nächsten Bild neu; danach die Mitte zurückholen
    await tick();
    await new Promise((r) => requestAnimationFrame(r));
    zeige(mitte);
  }
  /** @param {1 | -1} richtung @param {{ x: number, y: number }} [um] */
  function zoomSchritt(richtung, um) {
    const z = d.zoom;
    const next = richtung > 0 ? STUFEN.find((s) => s > z + 0.001) : [...STUFEN].reverse().find((s) => s < z - 0.001);
    if (next) zoomAuf(next, um);
  }
  const einpassen = () => leinwand?.einpassen();
  // Jedes Dokument wird beim ersten Zeigen eingepasst; danach behält es seinen Zoom
  $effect(() => {
    const doc = d;
    if (!leinwand || doc.eingepasst) return;
    requestAnimationFrame(() => {
      leinwand?.einpassen();
      doc.eingepasst = true;
    });
  });

  // ---------- Bildmesswerte (Histogramm, Info, Pipette) ----------
  const liste = $derived(stapel(d));
  const fotoIndex = $derived(liste.findLastIndex((x) => x.e.quelle && x.sichtbar));
  const foto = $derived(fotoIndex === -1 ? null : liste[fotoIndex]);
  const fotoUrl = $derived(foto ? bildFuer(foto.e.quelle)?.url : undefined);
  $effect(() => {
    ladeProbe(fotoUrl);
  });
  const fotoProbe = $derived(probe(fotoUrl));
  const histo = $derived(fotoProbe && foto ? histogramm(fotoProbe, farbeFuer(liste, fotoIndex)) : null);
  // Histogramm, das eine Einstellungsebene als Eingang sieht: nur die Korrekturen unter ihr
  const histoEingang = $derived.by(() => {
    if (!fotoProbe || !foto || !e || e.kind !== 'einstellung') return histo?.klassen ?? null;
    const j = d.ebenen.indexOf(e);
    if (j > fotoIndex) return histo?.klassen ?? null;
    return histogramm(fotoProbe, farbeFuer(liste.slice(j + 1), fotoIndex - j - 1)).klassen;
  });

  let zeiger = $state(/** @type {{ x: number, y: number } | null} */ (null));
  /** Farbe des Bildes an einem Punkt, nach den Korrekturen @param {{ x: number, y: number }} p @param {number} [n] */
  function farbeAn(p, n = 1) {
    if (!foto?.kasten || !fotoProbe) return null;
    const k = foto.kasten;
    const u = (p.x - k.x) / k.w;
    const v = (p.y - k.y) / k.h;
    if (u < 0 || u > 1 || v < 0 || v > 1) return null;
    return farbeFuer(liste, fotoIndex)(farbeBei(fotoProbe, u, v, n));
  }
  const zeigerFarbe = $derived(zeiger ? farbeAn(zeiger) : null);
  let pipetteFarbe = $state('');
  /** @param {{ x: number, y: number }} p */
  function pipette(p) {
    const c = farbeAn(p, Number(wb.pipetteBereich));
    if (!c) return melde('Außerhalb des Bildes gibt es keine Farbe.');
    wb.vorn = hexVon(c);
    pipetteFarbe = wb.vorn;
  }

  // ---------- Werkzeuge auf der Leinwand ----------
  /** @param {string} id @param {number} x @param {number} y @param {boolean} frei */
  function ziehen(id, x, y, frei) {
    const l = d.ebenen.find((/** @type {any} */ t) => t.id === id);
    if (!l) return;
    const k = kastenVon(l, d);
    let nx = Math.round(x);
    let ny = Math.round(y);
    if (wb.ansicht.einrasten && !frei) {
      const fang = 8 / d.zoom;
      if (Math.abs(nx + k.w / 2 - d.breite / 2) < fang) nx = Math.round(d.breite / 2 - k.w / 2);
      if (Math.abs(ny + k.h / 2 - d.hoehe / 2) < fang) ny = Math.round(d.hoehe / 2 - k.h / 2);
      if (wb.ansicht.hilfslinien) {
        for (const g of d.hilfslinien) {
          if (g.axis === 'x') {
            if (Math.abs(nx - g.px) < fang) nx = g.px;
            else if (Math.abs(nx + k.w - g.px) < fang) nx = g.px - k.w;
          } else if (Math.abs(ny - g.px) < fang) ny = g.px;
          else if (Math.abs(ny + k.h - g.px) < fang) ny = g.px - k.h;
        }
      }
    }
    l.x = nx;
    l.y = ny;
  }
  /** @param {{ x: number, y: number }} p */
  function textSetzen(p) {
    const v = wb.textVorgabe;
    const neu = neueEbene();
    Object.assign(neu, { name: 'Text', kind: 'text', text: 'Text', schrift: v.schrift, groesse: v.groesse, ausrichtung: v.ausrichtung, farbe: wb.vorn, x: p.x, y: Math.round(p.y - v.groesse * 0.6) });
    delete neu.w;
    delete neu.h;
    wb.tafelMitte = 'eigenschaften';
  }
  function malStart() {
    const l = ebene();
    if (l && l.kind === 'bild' && !l.quelle && !l.fuellung && !l.lock?.alles && !l.lock?.bild) {
      if (l.visible === false) l.visible = true;
      return l.id;
    }
    if (wb.werkzeug === 'radierer') {
      melde(l ? `Der Radierer wirkt nur auf Malebenen; ${l.name} ist keine.` : 'Erst eine Malebene wählen.');
      return null;
    }
    const zahl = d.ebenen.filter((/** @type {any} */ x) => x.name.startsWith('Malebene')).length + 1;
    const neu = neueEbene();
    neu.name = `Malebene ${zahl}`;
    return neu.id;
  }
  /** @param {string} id @param {string} pixel */
  function malEnde(id, pixel) {
    const l = d.ebenen.find((/** @type {any} */ t) => t.id === id);
    if (l) l.pixel = pixel;
  }

  // Transformationsrahmen und intelligente Hilfslinien an der gewählten Ebene
  const kasten = $derived.by(() => {
    void schriftStand;
    return pixelEbene && e ? kastenVon(e, d) : null;
  });
  const rahmen = $derived(wb.rahmen && wb.werkzeug === 'verschieben' && kasten && e?.visible !== false ? { ...kasten, rotate: e?.rot ?? 0 } : null);
  const schlau = $derived.by(() => {
    if (!wb.ansicht.schlau || wb.werkzeug !== 'verschieben' || !kasten) return [];
    if (kasten.w >= d.breite && kasten.h >= d.hoehe) return [];
    const out = [];
    // je Mitte eine Linie und ein Maßschild ohne Linie neben der Ebene
    if (Math.abs(kasten.x + kasten.w / 2 - d.breite / 2) < 0.6) out.push({ x: d.breite / 2 }, { x: d.breite / 2, y: Math.min(d.hoehe - 30, kasten.y + kasten.h + 44), label: 'Mitte', line: false });
    if (Math.abs(kasten.y + kasten.h / 2 - d.hoehe / 2) < 0.6) out.push({ y: d.hoehe / 2 }, { y: d.hoehe / 2, x: Math.min(d.breite - 60, kasten.x + kasten.w + 60), label: 'Mitte', line: false });
    return out;
  });

  // Rechteckauswahl mit festem Seitenverhältnis
  /** @param {{ x: number, y: number, w: number, h: number } | null} box */
  function auswahlGezogen(box) {
    if (!box || wb.verhaeltnis === 'frei') return;
    const [a, b] = wb.verhaeltnis.split(':').map(Number);
    d.rechteck = { ...box, h: Math.min(d.hoehe - box.y, Math.round((box.w * b) / a)) };
  }

  // ---------- Hilfslinien ----------
  function hilfslinienGeaendert(/** @type {any[]} */ g) {
    if (!wb.ansicht.hilfslinien) {
      d.hilfslinien = [...d.hilfslinien, ...g];
      wb.ansicht.hilfslinien = true;
    } else d.hilfslinien = g;
  }
  function hilfslinieMitte() {
    d.hilfslinien = [...d.hilfslinien, { id: `hl-${Date.now()}`, axis: 'x', px: Math.round(d.breite / 2) }];
    wb.ansicht.hilfslinien = true;
  }

  // ---------- Menüs ----------
  const korrekturEintraege = Object.entries(KORREKTUREN).map(([id, k]) => ({ id: `korrektur-${id}`, label: k.label, icon: k.icon, shortcut: /** @type {any} */ (k).shortcut, tu: () => einstellung(/** @type {any} */ (id)) }));
  /** @param {keyof typeof KORREKTUREN} art */
  function einstellung(art) {
    neueEinstellung(art);
    wb.dockZu = false;
  }
  const keineEbene = 'Erst eine Ebene wählen';
  const menues = $derived([
    {
      label: 'Datei',
      items: [
        { id: 'zuletzt', label: 'Zuletzt geöffnet', icon: 'clock-rotate-left', items: wb.dokumente.map((x) => ({ id: `oeffne-${x.id}`, label: x.name, checked: x.id === wb.aktiv, radio: true, tu: () => oeffnen(x.id) })) },
        { type: 'separator' },
        { id: 'speichern', label: 'Speichern', icon: 'floppy-disk', shortcut: '⌘S', tu: sichern },
        { id: 'export', label: 'Exportieren …', icon: 'download', shortcut: '⌥⇧⌘E', tu: () => exportOeffnen() },
        { type: 'separator' },
        { id: 'schliessen', label: 'Dokument schließen', icon: 'xmark', shortcut: '⌥⌘W', disabled: wb.offen.length < 2, reason: 'Das letzte offene Dokument bleibt offen', tu: () => schliessen(wb.aktiv) },
      ],
    },
    {
      label: 'Bearbeiten',
      items: [
        { id: 'zurueck', label: kannZurueck() ? `Rückgängig: ${zurueckName()}` : 'Rückgängig', icon: 'rotate-left', shortcut: '⌘Z', disabled: !kannZurueck(), reason: 'Nichts rückgängig zu machen', tu: zurueck },
        { id: 'vor', label: kannVor() ? `Wiederholen: ${vorName()}` : 'Wiederholen', icon: 'rotate-right', shortcut: '⇧⌘Z', disabled: !kannVor(), reason: 'Nichts zu wiederholen', tu: vor },
        { type: 'separator' },
        { id: 'tauschen', label: 'Farben tauschen', icon: 'right-left', shortcut: 'X', tu: () => ([wb.vorn, wb.hinten] = [wb.hinten, wb.vorn]) },
        { id: 'standard', label: 'Schwarz und Weiß', icon: 'circle-half-stroke', shortcut: 'D', tu: () => ((wb.vorn = '#000000'), (wb.hinten = '#ffffff')) },
      ],
    },
    {
      label: 'Bild',
      items: [
        { type: 'header', label: `${d.breite} x ${d.hoehe} px, ${d.modus}` },
        { id: 'spiegel-h', label: 'Waagrecht spiegeln', icon: 'left-right', checked: d.spiegeln.h, tu: () => spiegeln('h') },
        { id: 'spiegel-v', label: 'Senkrecht spiegeln', icon: 'up-down', checked: d.spiegeln.v, tu: () => spiegeln('v') },
      ],
    },
    {
      label: 'Ebene',
      items: [
        { id: 'neu', label: 'Neue Ebene', icon: 'square-plus', iconVariant: 'regular', shortcut: '⇧⌘N', tu: neueEbene },
        { id: 'einstellung', label: 'Neue Einstellungsebene', icon: 'circle-half-stroke', items: korrekturEintraege },
        { id: 'dupl', label: 'Ebene duplizieren', icon: 'clone', iconVariant: 'regular', shortcut: '⌘J', disabled: !e, reason: keineEbene, tu: duplizieren },
        { id: 'loeschen', label: 'Ebene löschen', icon: 'trash-can', iconVariant: 'regular', shortcut: 'Entf', disabled: !e || !!e.lock?.alles, reason: e ? `${e.name} ist fixiert` : keineEbene, tu: loeschen },
        { type: 'separator' },
        { id: 'sicht', label: 'Ein- oder ausblenden', icon: 'eye', shortcut: '⌘,', disabled: !e, reason: keineEbene, tu: sichtbarkeit },
        { id: 'hoch', label: 'Nach oben', icon: 'arrow-up', shortcut: '⌘]', disabled: !e || d.ebenen.indexOf(e) === 0, reason: e ? 'Die Ebene liegt schon oben' : keineEbene, tu: () => ordnen(-1) },
        { id: 'runter', label: 'Nach unten', icon: 'arrow-down', shortcut: '⌘[', disabled: !e || d.ebenen.indexOf(e) === d.ebenen.length - 1, reason: e ? 'Die Ebene liegt schon unten' : keineEbene, tu: () => ordnen(1) },
      ],
    },
    {
      label: 'Auswahl',
      items: [
        { id: 'alles', label: 'Alles auswählen', icon: 'expand', shortcut: '⌘A', tu: allesWaehlen },
        { id: 'aufheben', label: 'Auswahl aufheben', icon: 'xmark', shortcut: '⌘D', disabled: !d.rechteck, reason: 'Es gibt keine Auswahl', tu: auswahlAufheben },
        { type: 'separator' },
        { id: 'rechteck', label: 'Rechteckauswahl', icon: 'square', iconVariant: 'regular', shortcut: 'M', checked: wb.werkzeug === 'rechteck', tu: () => (wb.werkzeug = 'rechteck') },
      ],
    },
    { label: 'Korrekturen', items: korrekturEintraege },
    {
      label: 'Ansicht',
      items: [
        { id: 'groesser', label: 'Vergrößern', icon: 'magnifying-glass-plus', shortcut: '⌘+', tu: () => zoomSchritt(1) },
        { id: 'kleiner', label: 'Verkleinern', icon: 'magnifying-glass-minus', shortcut: '⌘-', tu: () => zoomSchritt(-1) },
        { id: 'ganz', label: 'Ganzes Bild', icon: 'expand', shortcut: '⌘0', tu: einpassen },
        { id: 'hundert', label: '100 %', icon: 'magnifying-glass', shortcut: '⌘1', tu: () => zoomAuf(1) },
        { type: 'separator' },
        { id: 'lineale', label: 'Lineale', checked: wb.ansicht.lineale, shortcut: '⌘R', tu: () => (wb.ansicht.lineale = !wb.ansicht.lineale) },
        { id: 'raster', label: 'Raster', checked: wb.ansicht.raster, shortcut: "⌘'", tu: () => (wb.ansicht.raster = !wb.ansicht.raster) },
        { id: 'hilfslinien', label: 'Hilfslinien', checked: wb.ansicht.hilfslinien, shortcut: '⌘;', tu: () => (wb.ansicht.hilfslinien = !wb.ansicht.hilfslinien) },
        { id: 'schlau', label: 'Intelligente Hilfslinien', checked: wb.ansicht.schlau, shortcut: '⌘U', tu: () => (wb.ansicht.schlau = !wb.ansicht.schlau) },
        { id: 'einrasten', label: 'Einrasten', checked: wb.ansicht.einrasten, shortcut: '⇧⌘;', tu: () => (wb.ansicht.einrasten = !wb.ansicht.einrasten) },
        { type: 'separator' },
        { id: 'hl-neu', label: 'Hilfslinie in der Mitte', icon: 'grip-lines-vertical', tu: hilfslinieMitte },
        { id: 'hl-sperren', label: 'Hilfslinien sperren', checked: wb.ansicht.gesperrt, shortcut: '⌥⌘;', tu: () => (wb.ansicht.gesperrt = !wb.ansicht.gesperrt) },
        { id: 'hl-weg', label: 'Hilfslinien löschen', icon: 'eraser', disabled: !d.hilfslinien.length, reason: 'Es gibt keine Hilfslinien', tu: () => (d.hilfslinien = []) },
        { type: 'separator' },
        { type: 'header', label: 'Darstellung' },
        { id: 'hell', label: 'Hell', radio: true, checked: prefs.theme === 'light', tu: () => setTheme('light') },
        { id: 'dunkel', label: 'Dunkel', radio: true, checked: prefs.theme === 'dark', tu: () => setTheme('dark') },
        { id: 'system', label: 'System', radio: true, checked: prefs.theme === 'system', tu: () => setTheme('system') },
        { id: 'schrift-plus', label: 'Schrift größer', icon: 'plus', shortcut: '⌥⌘+', tu: () => stepScale(1) },
        { id: 'schrift-minus', label: 'Schrift kleiner', icon: 'minus', shortcut: '⌥⌘-', tu: () => stepScale(-1) },
        { id: 'schrift-null', label: 'Schrift normal', icon: 'text-height', shortcut: '⌥⌘0', tu: () => stepScale(0) },
      ],
    },
    {
      label: 'Fenster',
      items: [
        { id: 'dock', label: 'Tafelspalte', checked: !wb.dockZu, tu: () => (wb.dockZu = !wb.dockZu) },
        { type: 'separator' },
        ...[
          ['navigator', 'Navigator', 'tafelOben'],
          ['histogramm', 'Histogramm', 'tafelOben'],
          ['info', 'Info', 'tafelOben'],
          ['eigenschaften', 'Eigenschaften', 'tafelMitte'],
          ['korrekturen', 'Korrekturen', 'tafelMitte'],
          ['ebenen', 'Ebenen', 'tafelUnten'],
          ['verlauf', 'Verlauf', 'tafelUnten'],
        ].map(([id, label, gruppe]) => ({
          id: `tafel-${id}`,
          label,
          checked: !wb.dockZu && /** @type {any} */ (wb)[gruppe] === id,
          tu: () => {
            wb.dockZu = false;
            /** @type {any} */ (wb)[gruppe] = id;
          },
        })),
        { type: 'separator' },
        { id: 'farbe', label: 'Farbe', icon: 'palette', checked: wb.dockOffen === 'farbe', tu: () => (wb.dockOffen = wb.dockOffen === 'farbe' ? '' : 'farbe') },
        { id: 'farbfelder', label: 'Farbfelder', icon: 'swatchbook', checked: wb.dockOffen === 'farbfelder', tu: () => (wb.dockOffen = wb.dockOffen === 'farbfelder' ? '' : 'farbfelder') },
      ],
    },
    { label: 'Hilfe', items: [{ id: 'kuerzel', label: 'Tastenkürzel …', icon: 'keyboard', iconVariant: 'regular', shortcut: '⌘/', tu: () => (wb.dialog = 'kuerzel') }] },
  ]);
  /** @param {any} entry */
  const ausfuehren = (entry) => entry?.tu?.();

  // ---------- Kontextmenüs ----------
  /** @param {MouseEvent | KeyboardEvent} ev */
  function flaecheMenue(ev) {
    const blattEl = flaecheRegion?.querySelector('[data-el="atelier/bildbearbeitung-dokument"]');
    /** @type {any[]} */
    let unter = [];
    if (blattEl && 'clientX' in ev) {
      const r = blattEl.getBoundingClientRect();
      const p = { x: ((ev.clientX - r.left) / r.width) * d.breite, y: ((ev.clientY - r.top) / r.height) * d.hoehe };
      unter = d.ebenen.filter((/** @type {any} */ l) => l.kind !== 'einstellung' && l.visible !== false && trefferBei([l], d, p));
    }
    return [
      ...(d.rechteck
        ? [
            { id: 'k-aufheben', label: 'Auswahl aufheben', icon: 'xmark', shortcut: '⌘D', tu: auswahlAufheben },
            { id: 'k-alles', label: 'Alles auswählen', icon: 'expand', shortcut: '⌘A', tu: allesWaehlen },
            { type: 'separator' },
          ]
        : []),
      ...(unter.length
        ? [
            { type: 'header', label: 'Ebenen unter dem Zeiger' },
            ...unter.map((l) => ({ id: `k-wahl-${l.id}`, label: l.name, checked: l.id === e?.id, radio: true, tu: () => (d.auswahl = [l.id]) })),
            { type: 'separator' },
          ]
        : []),
      { id: 'k-dupl', label: 'Ebene duplizieren', icon: 'clone', iconVariant: 'regular', shortcut: '⌘J', disabled: !e, reason: keineEbene, tu: duplizieren },
      { id: 'k-sicht', label: e?.visible === false ? 'Ebene einblenden' : 'Ebene ausblenden', icon: 'eye', disabled: !e, reason: keineEbene, tu: sichtbarkeit },
      { id: 'k-einst', label: 'Neue Einstellungsebene', icon: 'circle-half-stroke', items: korrekturEintraege },
      { type: 'separator' },
      { id: 'k-ganz', label: 'Ganzes Bild', icon: 'expand', shortcut: '⌘0', tu: einpassen },
      { id: 'k-100', label: '100 %', icon: 'magnifying-glass', shortcut: '⌘1', tu: () => zoomAuf(1) },
      { id: 'k-raster', label: 'Raster', checked: wb.ansicht.raster, shortcut: "⌘'", tu: () => (wb.ansicht.raster = !wb.ansicht.raster) },
    ];
  }
  const ebenenMenue = () => [
    { id: 'e-neu', label: 'Neue Ebene', icon: 'square-plus', iconVariant: 'regular', shortcut: '⇧⌘N', tu: neueEbene },
    { id: 'e-dupl', label: 'Ebene duplizieren', icon: 'clone', iconVariant: 'regular', shortcut: '⌘J', disabled: !e, reason: keineEbene, tu: duplizieren },
    { id: 'e-sicht', label: e?.visible === false ? 'Einblenden' : 'Ausblenden', icon: 'eye', disabled: !e, reason: keineEbene, tu: sichtbarkeit },
    { id: 'e-einst', label: 'Neue Einstellungsebene', icon: 'circle-half-stroke', items: korrekturEintraege },
    { type: 'separator' },
    { id: 'e-hoch', label: 'Nach oben', icon: 'arrow-up', shortcut: '⌘]', disabled: !e || d.ebenen.indexOf(e) === 0, reason: e ? 'Die Ebene liegt schon oben' : keineEbene, tu: () => ordnen(-1) },
    { id: 'e-runter', label: 'Nach unten', icon: 'arrow-down', shortcut: '⌘[', disabled: !e || d.ebenen.indexOf(e) === d.ebenen.length - 1, reason: e ? 'Die Ebene liegt schon unten' : keineEbene, tu: () => ordnen(1) },
    { type: 'separator' },
    { id: 'e-loeschen', label: 'Ebene löschen', icon: 'trash-can', iconVariant: 'regular', shortcut: 'Entf', disabled: !e || !!e.lock?.alles, reason: e ? `${e.name} ist fixiert` : keineEbene, tu: loeschen },
  ];
  const tafelMenue = [
    { id: 't-zu', label: 'Tafelspalte einklappen', icon: 'angles-right', tu: () => (wb.dockZu = true) },
    { id: 't-farbe', label: 'Farbe schwebend öffnen', icon: 'palette', tu: () => (wb.dockOffen = 'farbe') },
  ];

  // ---------- Tasten ohne Menüeintrag ----------
  // Die Kürzel der Menüs führt die Menüleiste aus (shortcuts); hier nur Pfeile (Ebene versetzen) und Entf auf der
  // Arbeitsfläche, die keinen eigenen Menüeintrag haben.
  $effect(() => {
    /** @param {KeyboardEvent} ev */
    const taste = (ev) => {
      if (ev.defaultPrevented || wb.dialog || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      const t = /** @type {HTMLElement} */ (ev.target);
      if (t !== document.body && !t.closest('[data-el="atelier/canvas"]')) return;
      const d10 = ev.shiftKey ? 10 : 1;
      const verschieben = wb.werkzeug === 'verschieben';
      /** @type {Record<string, (() => unknown) | null>} */
      const tasten = {
        Delete: loeschen,
        Backspace: loeschen,
        ArrowLeft: verschieben ? () => versetze(-d10, 0) : null,
        ArrowRight: verschieben ? () => versetze(d10, 0) : null,
        ArrowUp: verschieben ? () => versetze(0, -d10) : null,
        ArrowDown: verschieben ? () => versetze(0, d10) : null,
      };
      const tu = tasten[ev.key];
      if (!tu) return;
      ev.preventDefault();
      tu();
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  });

  /** Gesperrter Eintrag per Kürzel: der Grund steht in der Statuszeile @param {string} _menue @param {any} entry */
  const gesperrt = (_menue, entry) => melde(`${entry.label.replace(/ …$/, '')}: ${entry.reason ?? 'gerade nicht möglich'}.`);

  /** Klick auf das schon gewählte Werkzeug: Hand passt das Bild ein, Zoom zeigt 100 % @param {string} id */
  function nochmals(id) {
    if (id === 'hand') einpassen();
    else if (id === 'zoom') zoomAuf(1);
  }

  // ---------- Ausgabe ----------
  let ausgabe = $state({ format: /** @type {'webp' | 'png' | 'jpeg'} */ ('webp'), qualitaet: 86, breite: 1536, hoehe: 1024, name: 'lesesaal-titelbild' });
  let laeuft = $state(false);
  function exportOeffnen() {
    ausgabe = { ...ausgabe, breite: d.breite, hoehe: d.hoehe, name: d.pfad.split('/').pop().replace(/\.[^.]+$/, '') };
    wb.dialog = 'export';
  }
  async function exportieren() {
    laeuft = true;
    try {
      const r = await ausgeben($state.snapshot(d), { ...ausgabe, praefix: 'leinwand' });
      toast('Exportiert', `${r.datei}, ${Math.round(r.groesse / 1024).toLocaleString('de-DE')} KB`);
      wb.dialog = '';
    } catch {
      toast('Ausgabe fehlgeschlagen', 'Das Bild ließ sich nicht schreiben. Bitte erneut versuchen.', 'warn');
    } finally {
      laeuft = false;
    }
  }

  // ---------- Reiter, Statuszeile ----------
  const reiter = $derived(
    wb.offen.map((id) => {
      const x = /** @type {any} */ (wb.dokumente.find((y) => y.id === id));
      const gew = x.ebenen.find((/** @type {any} */ l) => l.id === x.auswahl.at(-1));
      return { id, name: x.name, path: x.pfad, zoom: `${Math.round(x.zoom * 100)} %`, detail: `${gew?.name ?? 'keine Ebene'}, ${x.modus}`, modified: geaendert(x) };
    }),
  );
  const FARBFELDER = [
    { color: '#E8590C', name: 'Orange' },
    { color: '#FFFFFF', name: 'Weiß' },
    { color: '#000000', name: 'Schwarz' },
    { color: '#F0A34A', name: 'Bernstein' },
    { color: '#C8243F', name: 'Rot' },
    { color: '#2EC4D6', name: 'Cyan' },
    { color: '#3A7DFF', name: 'Blau' },
    { color: '#22A36A', name: 'Grün' },
    { color: '#FFD43B', name: 'Gelb' },
    { color: '#5C3A1E', name: 'Braun' },
    { color: '#86868E', name: 'Grau' },
    { color: '#1D1712', name: 'Tiefbraun' },
  ];
  // Platz in der Tafelspalte: bei Einstellungsebenen bekommen ihre Regler (Kurve, Tonwerte) den Vorrang, sonst die Ebenen
  const eigVorrang = $derived(e?.kind === 'einstellung' && wb.tafelMitte === 'eigenschaften');
  // Untergrenzen beim Schrumpfen (px bei Faktor 1, wachsen mit der Schrift): Eigenschaften und Ebenen zeigen Kopf (26),
  // Innenrand (12) und drei Zeilen ihres Inhalts, der Rest rollt; Eigenschaften Zeilen zu 24 px mit 4 px Lücke, Ebenen
  // die Zeile mit Mischmodus und Deckkraft, die Fixierung (zusammen 69) und drei Ebenen zu 32 px. Der Navigator behält
  // seine Höhe und gibt erst ab, wenn beide an ihrer Untergrenze stehen: höchstens die Spalte ohne die beiden
  // Untergrenzen (118 + 203 = 321 px, als Klasse am Navigator); dann zeigt er immer noch mehr als drei Zeilen.
  const TAFEL_MIN = { mitte: 26 + 12 + 3 * 24 + 2 * 4, unten: 26 + 12 + 69 + 3 * 32 };
  const histoKennwerte = $derived(histo ? { mittel: histo.mittel, abweichung: histo.abweichung, zentral: histo.zentral } : undefined);
</script>

<DemoKit
  title="{design.name} · Bildbearbeitung"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/bildbearbeitung/"
  darkClass={design.darkClass}
  {elements}
/>

<div data-el="atelier/bildbearbeitung-werkbank" class="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_minmax(0,1fr)_auto] overflow-hidden bg-at-grund text-at-text select-none">
  <MenuBar menus={menues} bind:open={menueOffen} appName="Atelier" appHref="./" appTitle="Atelier" shortcuts onselect={(_, entry) => ausfuehren(entry)} onblocked={gesperrt} class="relative z-30">
    {#snippet end()}
      <Badge plain icon="newspaper" title="Absicht des Dokuments">Titelbild</Badge>
      {#if geaendert(d)}
        <Badge plain tone="warn" icon="circle" title="Seit dem letzten Sichern geändert">Nicht gesichert</Badge>
      {:else}
        <Badge plain tone="gut" icon="cloud-arrow-up" title="Gesichert in der Ablage">Gesichert {wb.gesichert}</Badge>
      {/if}
      <Button variant="primary" icon="download" onclick={exportOeffnen}>Exportieren</Button>
    {/snippet}
  </MenuBar>

  <Optionen {zoomAuf} {einpassen} {pipetteFarbe} onfarbe={() => (wb.dockOffen = 'farbe')} />

  <div class="grid min-h-0 grid-cols-[auto_minmax(0,1fr)_auto]">
    <ToolPalette groups={WERKZEUGE} bind:value={wb.werkzeug} keys onreselect={nochmals} class="min-h-0">
      {#snippet footer()}
        <ColorPair bind:front={wb.vorn} bind:back={wb.hinten} onpick={() => (wb.dockOffen = 'farbe')} />
      {/snippet}
    </ToolPalette>

    <section aria-label="Dokument" class="grid min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)]">
      <DocumentTabs tabs={reiter} bind:value={wb.aktiv} onclose={schliessen} />
      <div bind:this={flaecheRegion} class="grid min-h-0 min-w-0">
        <ContextMenu bind:this={flaecheKontext} label="Arbeitsfläche" items={flaecheMenue} onselect={ausfuehren} class="grid min-h-0 min-w-0">
          <div bind:this={bereich} class="grid min-h-0 min-w-0">
            {#key d.id + (wb.ansicht.lineale ? '-l' : '')}
              {#if wb.ansicht.lineale}
                <RulerFrame
                  guides={wb.ansicht.hilfslinien ? d.hilfslinien : []}
                  origin={ursprung}
                  zoom={d.zoom}
                  locked={wb.ansicht.gesperrt}
                  onchange={hilfslinienGeaendert}
                  class="min-h-0"
                >
                  {@render flaecheInhalt()}
                </RulerFrame>
              {:else}
                <div class="relative grid min-h-0 min-w-0">{@render flaecheInhalt()}</div>
              {/if}
            {/key}
          </div>
        </ContextMenu>
      </div>
    </section>

    <PanelDock
      symbols={[
        { id: 'farbe', label: 'Farbe', icon: 'palette' },
        { id: 'farbfelder', label: 'Farbfelder', icon: 'swatchbook' },
      ]}
      bind:collapsed={wb.dockZu}
      bind:open={wb.dockOffen}
      floatingWidth={wb.dockOffen === 'farbe' ? 456 : undefined}
      class="min-h-0"
    >
      <Panel
        tabs={[
          { id: 'navigator', label: 'Navigator' },
          { id: 'histogramm', label: 'Histogramm' },
          { id: 'info', label: 'Info' },
        ]}
        bind:active={wb.tafelOben}
        menu={tafelMenue}
        onmenu={ausfuehren}
        class="max-h-[calc(100%-20.0625rem*var(--at-faktor))]"
      >
        {#snippet children(id)}
          {#if id === 'navigator'}
            <Navigator dok={d} {sicht} zoom={d.zoom} {schriftStand} onzeige={zeige} onzoom={(z) => zoomAuf(z)} onschritt={(r) => zoomSchritt(r)} />
          {:else if id === 'histogramm'}
            <Histogram values={histo?.klassen.rgb ?? []} loading={!histo && !!foto} stats={histoKennwerte} label="Histogramm der Helligkeit nach den Korrekturen" empty="Keine sichtbare Bildebene" />
          {:else}
            <DescriptionList
              variant="raster"
              columns={3}
              items={[
                { term: 'R', value: zeigerFarbe?.[0] ?? '-', numeric: true },
                { term: 'G', value: zeigerFarbe?.[1] ?? '-', numeric: true },
                { term: 'B', value: zeigerFarbe?.[2] ?? '-', numeric: true },
              ]}
            />
            <DescriptionList
              variant="raster"
              columns={2}
              items={[
                { term: 'X', value: zeiger?.x ?? '-', unit: 'px', numeric: true },
                { term: 'Y', value: zeiger?.y ?? '-', unit: 'px', numeric: true },
              ]}
            />
            <p class="flex min-w-0 items-center gap-at-l6 text-at-text-2">
              Farbwert
              {#if zeigerFarbe}<ColorSwatch static color={hexVon(zeigerFarbe)} name="Farbe unter dem Zeiger" /><span class="at-zahl text-at-text">{hexVon(zeigerFarbe).toUpperCase()}</span>{:else}<span class="at-zahl">-</span>{/if}
            </p>
            <p class="text-at-status text-at-text-3">{zeiger ? 'Werte unter dem Zeiger, nach allen Korrekturen' : 'Zeiger über das Bild führen'}</p>
          {/if}
        {/snippet}
      </Panel>
      <Panel
        tabs={[
          { id: 'eigenschaften', label: 'Eigenschaften' },
          { id: 'korrekturen', label: 'Korrekturen' },
        ]}
        bind:active={wb.tafelMitte}
        menu={tafelMenue}
        onmenu={ausfuehren}
        shrink={eigVorrang ? 1 : 3}
        minHeight={TAFEL_MIN.mitte}
      >
        {#snippet children(id)}
          {#if id === 'eigenschaften'}
            <Eigenschaften histogramm={histoEingang} onfarbe={() => (wb.dockOffen = 'farbe')} />
          {:else}
            <Adjustments items={Object.entries(KORREKTUREN).map(([kid, k]) => ({ id: kid, label: k.label, icon: k.icon, shortcut: /** @type {any} */ (k).shortcut }))} onadd={(kid) => einstellung(/** @type {any} */ (kid))} />
            <p class="text-at-status text-at-text-3">Die neue Ebene liegt über {e?.name ?? 'der obersten Ebene'} und wirkt auf alles darunter.</p>
          {/if}
        {/snippet}
      </Panel>
      <Panel
        tabs={[
          { id: 'ebenen', label: 'Ebenen', count: d.ebenen.length },
          { id: 'verlauf', label: 'Verlauf' },
        ]}
        bind:active={wb.tafelUnten}
        menu={tafelMenue}
        onmenu={ausfuehren}
        grow
        shrink={eigVorrang ? 3 : 1}
        minHeight={TAFEL_MIN.unten}
      >
        {#snippet children(id)}
          {#if id === 'ebenen'}
            <div bind:this={ebenenRegion} class="min-w-0">
              <ContextMenu bind:this={ebenenKontext} label="Ebenen" items={ebenenMenue} onselect={ausfuehren}>
                <LayerList bind:layers={d.ebenen} bind:selected={d.auswahl} onmessage={melde}>
                  {#snippet preview(layer)}
                    {#if layer.quelle}
                      <Bild bild={bildFuer(layer.quelle)} />
                    {:else if layer.fuellung}
                      <span class="block size-full" style:background-color={layer.fuellung}></span>
                    {:else if layer.pixel}
                      <img src={layer.pixel} alt="" />
                    {/if}
                  {/snippet}
                </LayerList>
              </ContextMenu>
            </div>
          {:else}
            <ListGroup
              variant="tafel"
              label="Verlauf"
              items={d.verlauf.schritte.map((s, i) => ({ id: s.id, label: s.label, icon: s.icon, muted: i > d.verlauf.index }))}
              selected={d.verlauf.schritte[d.verlauf.index].id}
              onselect={(sid) => springe(d, d.verlauf.schritte.findIndex((s) => s.id === sid))}
            />
          {/if}
        {/snippet}
      </Panel>
      {#snippet floating(id, close)}
        <Panel title={id === 'farbe' ? 'Farbe' : 'Farbfelder'} floating collapsible={false} onclose={close}>
          {#snippet children()}
            {#if id === 'farbe'}
              <ColorPicker bind:value={wb.vorn} label="Vordergrundfarbe" recent={FARBFELDER.slice(0, 8)} onpickimage={() => ((wb.werkzeug = 'pipette'), close())} />
            {:else}
              <Swatches swatches={FARBFELDER} bind:value={wb.vorn} onpick={(c, w) => w === 'hinten' && (wb.hinten = c)} />
            {/if}
          {/snippet}
        </Panel>
      {/snippet}
    </PanelDock>
  </div>

  <StatusBar message={wb.meldung} onmessageend={() => (wb.meldung = '')}>
    <StatusItem title="Zoom">
      <NumberField label="Zoom" showLabel={false} value={Math.round(d.zoom * 100)} unit="%" min={5} max={800} vorgabe={100} width="b54" onchange={(v) => zoomAuf(v / 100)} />
    </StatusItem>
    <StatusItem>Dokument: <span class="at-zahl text-at-text">{d.breite} x {d.hoehe}</span> px</StatusItem>
    <StatusItem prio="mittel">Ebene: <span class="text-at-text">{e?.name ?? 'keine'}</span></StatusItem>
    {#if d.rechteck}<StatusItem prio="mittel" icon="vector-square">Auswahl: <span class="at-zahl text-at-text">{d.rechteck.w} x {d.rechteck.h}</span> px</StatusItem>{/if}
    <StatusItem prio="nebensache">X <span class="at-zahl text-at-text">{zeiger?.x ?? '-'}</span> Y <span class="at-zahl text-at-text">{zeiger?.y ?? '-'}</span></StatusItem>
    <StatusItem prio="nebensache">R <span class="at-zahl text-at-text">{zeigerFarbe?.[0] ?? '-'}</span> G <span class="at-zahl text-at-text">{zeigerFarbe?.[1] ?? '-'}</span> B <span class="at-zahl text-at-text">{zeigerFarbe?.[2] ?? '-'}</span></StatusItem>
    {#snippet end()}
      <StatusItem><StatusDot tone="gut">Ablage</StatusDot></StatusItem>
      <StatusItem prio="mittel" icon="microchip">Rechnet im Browser</StatusItem>
    {/snippet}
  </StatusBar>
</div>

{#snippet flaecheInhalt()}
  <Canvas
    bind:this={leinwand}
    width={d.breite}
    height={d.hoehe}
    bind:zoom={d.zoom}
    bind:origin={ursprung}
    bind:viewport={sicht}
    fit={false}
    tool={wb.werkzeug === 'rechteck' ? 'auswahl' : 'verschieben'}
    frame={rahmen}
    bind:selection={d.rechteck}
    onselection={auswahlGezogen}
    smart={schlau}
    grid={wb.ansicht.raster}
    guides={wb.ansicht.lineale || !wb.ansicht.hilfslinien ? {} : { x: d.hilfslinien.filter((g) => g.axis === 'x').map((g) => g.px), y: d.hilfslinien.filter((g) => g.axis === 'y').map((g) => g.px) }}
    label="Arbeitsfläche {d.name}"
    class="size-full"
  >
    {#snippet bild()}
      <Dokument
        dok={d}
        praefix="leinwand"
        werkzeug={wb.werkzeug}
        pinsel={wb.werkzeug === 'radierer' ? wb.radierer : wb.pinsel}
        farbe={wb.vorn}
        automatisch={wb.automatisch}
        {schriftStand}
        onzeiger={(p) => (zeiger = p)}
        onwahl={(id) => (d.auswahl = [id])}
        onziehen={ziehen}
        onpipette={pipette}
        ontext={textSetzen}
        onzoom={(p, aus) => zoomSchritt((wb.zoomRichtung === 'rein') !== aus ? 1 : -1, p)}
        onmalstart={malStart}
        onmalende={malEnde}
        onmeldung={melde}
      />
    {/snippet}
  </Canvas>
{/snippet}

<Dialog open={wb.dialog === 'export'} title="Exportieren" onclose={() => (wb.dialog = '')} onconfirm={exportieren}>
  <FormTable labelWidth="dialog" gap="dialog">
    <FormRow label="Dateiname" cols="dialog">{#snippet children({ id })}<TextInput {id} bind:value={ausgabe.name} />{/snippet}</FormRow>
    <FormRow label="Format" cols="dialog">
      {#snippet children({ id })}
        <Select {id} bind:value={ausgabe.format} options={[{ value: 'webp', label: 'WebP' }, { value: 'jpeg', label: 'JPEG' }, { value: 'png', label: 'PNG (verlustfrei)' }]} />
      {/snippet}
    </FormRow>
    <SliderRow cols="dialog" label="Qualität" bind:value={ausgabe.qualitaet} min={10} max={100} vorgabe={86} unit="%" disabled={ausgabe.format === 'png'} reason="PNG speichert verlustfrei" />
    <FormRow label="Größe" cols="dialog" group>
      {#snippet children()}<Dimensions bind:width={ausgabe.breite} bind:height={ausgabe.hoehe} unit="px" min={16} max={6000} />{/snippet}
    </FormRow>
  </FormTable>
  <p class="mt-at-l8 text-at-status text-at-text-3">Alle sichtbaren Ebenen mit ihren Korrekturen, {d.spiegeln.h || d.spiegeln.v ? 'gespiegelt, ' : ''}als eine Datei.</p>
  {#snippet footer()}
    <Button onclick={() => (wb.dialog = '')}>Abbrechen</Button>
    <Button variant="primary" icon="download" loading={laeuft} loadingLabel="Wird geschrieben" onclick={exportieren}>Exportieren</Button>
  {/snippet}
</Dialog>

<Dialog open={wb.dialog === 'kuerzel'} title="Tastenkürzel" size="kuerzel" onclose={() => (wb.dialog = '')}>
  <ShortcutList groups={KUERZEL} />
  {#snippet footer()}<Button variant="primary" onclick={() => (wb.dialog = '')}>Fertig</Button>{/snippet}
</Dialog>

<ToastStack items={wb.toasts} ondismiss={(id) => (wb.toasts = wb.toasts.filter((t) => t.id !== id))} />
