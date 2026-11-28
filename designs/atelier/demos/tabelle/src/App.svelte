<script>
  // Tabellenkalkulation im Stil der Werkbank (Vorgabe 5.2): Fensterrahmen, Menüleiste, Formatleiste, Formelzeile,
  // Zellraster mit Spalten A bis P und Zeilennummern, Blattreiter unten, Tafelspalte mit Diagramm und Funktionen,
  // Statuszeile mit Summe, Mittel und Anzahl der Auswahl. Formeln rechnen live (SUMME, MITTELWERT, MIN, MAX, ANZAHL,
  // RUNDEN), Kopieren und Einfügen verschieben Bezüge, Rückgängig über alle Schritte. Bearbeiten in der Zelle führt das
  // Raster (F2, Enter, Doppelklick, Tippen), ebenso aktive Zelle und Anker; Ausrichtung je Zelle über cellAlign, Fett über cellClass,
  // eingestellt in der Format-Tafel. Die Menüleiste führt die Kürzel ihrer Einträge selbst aus.
  // Ansichten: ohne Angabe das Blatt "Ausgaben", sonst ?seite=blatt&id=messwerte|lager.
  import { tick } from 'svelte';
  import { DemoKit, prefs, setTheme, stepScale } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    WindowFrame,
    MenuBar,
    Toolbar,
    DataGrid,
    ContextMenu,
    DocumentTabs,
    PanelDock,
    Panel,
    StatusBar,
    StatusItem,
    Dialog,
    SheetDialog,
    ShortcutList,
    EmptyState,
    Button,
    IconButton,
    ToggleButton,
    Segmented,
    Select,
    TextInput,
    Checkbox,
    NumberField,
    FormRow,
    Divider,
    Icon,
    STATUS_VALUE,
  } from '@designkatalog/atelier';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { SPALTEN, ZEILEN } from './data.js';
  import { adresse, spalte, spanneAus, spanneText, zelleAus, zeige } from './lib/formel.js';
  import {
    mappe,
    verlauf,
    aktivesBlatt,
    blattVon,
    werteVon,
    adressenIn,
    setze,
    leere,
    formatiere,
    formatVon,
    kopiere,
    einfuege,
    hatAblage,
    sortiere,
    neuesBlatt,
    benenne,
    entferneBlatt,
    setzeDiagramm,
    rueckgaengig,
    wiederholen,
  } from './lib/mappe.svelte.js';
  import { blattAusAdresse, zeigeBlatt, beiAdresswechsel } from './lib/router.svelte.js';
  import Formelzeile from './parts/Formelzeile.svelte';
  import Diagramm from './parts/Diagramm.svelte';
  import Funktionen from './parts/Funktionen.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'tabelle' }))];
  const ERSTES = mappe.blaetter[0].id;

  // ---------- Ansicht aus der Adresse ----------
  const start = blattAusAdresse();
  if (start && blattVon(start)) mappe.aktiv = start;
  $effect(() => beiAdresswechsel((id) => (mappe.aktiv = id && blattVon(id) ? id : ERSTES)));
  function oeffneBlatt(id) {
    if (bearbeiten) uebernimm('bleibt');
    mappe.aktiv = id;
    zeigeBlatt(id, ERSTES);
  }

  // ---------- Blatt, Werte, Raster ----------
  const blatt = $derived(aktivesBlatt());
  const werte = $derived(werteVon(blatt));
  const spalten = $derived(Array.from({ length: SPALTEN }, (_, c) => ({ key: `${blatt.id}-${spalte(c)}`, label: spalte(c), width: blatt.breiten[spalte(c)] ?? 92 })));
  const zeilen = $derived(
    Array.from({ length: ZEILEN }, (_, r) => {
      const zeile = /** @type {Record<string, any>} */ ({ id: r });
      for (let c = 0; c < SPALTEN; c++) {
        const a = adresse(r, c);
        zeile[`${blatt.id}-${spalte(c)}`] = zeige(werte[a], formatVon(blatt, a));
      }
      return zeile;
    }),
  );

  // Zellformat im Raster: Ausrichtung (Vorgabe Zahlen rechts, Text links) über cellAlign, Fett und Fehler der Formel
  // über cellClass
  const AUSRICHTUNG = /** @type {const} */ ({ links: 'left', mitte: 'center', rechts: 'right' });
  /** @param {Record<string, any>} _row @param {{ key: string }} _col @param {number} r @param {number} c */
  function zellLage(_row, _col, r, c) {
    const a = adresse(r, c);
    const f = formatVon(blatt, a);
    const v = werte[a];
    const rechts = typeof v === 'number' || (v !== null && typeof v === 'object');
    return AUSRICHTUNG[f.ausrichtung && f.ausrichtung !== 'auto' ? f.ausrichtung : rechts ? 'rechts' : 'links'];
  }
  /** @param {Record<string, any>} _row @param {{ key: string }} _col @param {number} r @param {number} c */
  function zellKlasse(_row, _col, r, c) {
    const a = adresse(r, c);
    const f = formatVon(blatt, a);
    const v = werte[a];
    const zahl = typeof v === 'number';
    const fehler = v !== null && typeof v === 'object';
    return [zahl && 'tabular-nums', f.fett && 'font-bold', fehler && 'text-at-gefahr'];
  }

  // ---------- Auswahl: das Raster führt aktive Zelle und Anker, die Spanne reicht vom Anker bis zur aktiven Zelle ----------
  let aktiv = $state({ r: 0, c: 0 });
  let anker = $state({ r: 0, c: 0 });
  const wahl = $derived({ r0: Math.min(anker.r, aktiv.r), r1: Math.max(anker.r, aktiv.r), c0: Math.min(anker.c, aktiv.c), c1: Math.max(anker.c, aktiv.c) });
  /** @type {HTMLElement | undefined} */
  let raster = $state();
  /** @type {any} */
  let gitter = $state();

  /** Zelle wählen (erweitern: Anker bleibt) und den Fokus ins Raster geben */
  function waehle(r, c, erweitern = false) {
    aktiv = { r: Math.max(0, Math.min(ZEILEN - 1, r)), c: Math.max(0, Math.min(SPALTEN - 1, c)) };
    if (!erweitern) anker = { ...aktiv };
    tick().then(() => gitter?.focus());
  }
  function waehleSpanne(s) {
    anker = { r: s.r0, c: s.c0 };
    waehle(s.r1, s.c1, true);
  }

  const aktivAdresse = $derived(adresse(aktiv.r, aktiv.c));
  const einzeln = $derived(wahl.r0 === wahl.r1 && wahl.c0 === wahl.c1);
  const namenfeld = $derived(einzeln ? aktivAdresse : spanneText(wahl));
  const aktivFormat = $derived(formatVon(blatt, aktivAdresse));

  // Kennzahlen der Auswahl für die Statuszeile
  const kennzahlen = $derived.by(() => {
    let anzahl = 0;
    const zahlen = [];
    for (const a of adressenIn(wahl)) {
      const v = werte[a];
      if (v === undefined || v === null) continue;
      anzahl++;
      if (typeof v === 'number') zahlen.push(v);
    }
    const summe = zahlen.reduce((x, y) => x + y, 0);
    return { anzahl, zahlen: zahlen.length, summe, mittel: zahlen.length ? summe / zahlen.length : 0 };
  });
  const zahlFormat = (n) => zeige(n, aktivFormat.art === 'standard' ? { art: 'zahl', dez: 2 } : aktivFormat);

  // ---------- Bearbeiten: in der Zelle (das Raster, editing) oder über die Formelzeile (bearbeiten) ----------
  /** @type {{ r: number, c: number, text: string } | null} */
  let zellEingabe = $state(null);
  let bearbeiten = $state(false);
  let entwurf = $state('');
  let zielAdresse = $state('A1');
  /** @type {HTMLInputElement | undefined} */
  let formelEingabe = $state();
  /** @type {HTMLInputElement | undefined} */
  let namenEingabe = $state();

  // ohne Bearbeitung in der Formelzeile zeigt sie die Eingabe der aktiven Zelle bzw. den Text der Zelle in Arbeit
  $effect(() => {
    if (!bearbeiten) entwurf = zellEingabe ? zellEingabe.text : (blatt.zellen[aktivAdresse] ?? '');
  });

  /** Eingabe der Zelle zum Bearbeiten im Raster: die Formel, nicht das Ergebnis */
  const rohText = (/** @type {Record<string, any>} */ row, /** @type {{ key: string }} */ col) =>
    blatt.zellen[adresse(row.id, spalten.findIndex((s) => s.key === col.key))] ?? '';

  /** Das Raster meldet den Text der Zelle; es geht danach selbst weiter (Enter nach unten, Tab nach rechts) */
  function zelleUebernehmen({ r, c, value }) {
    bezugZuletzt = null;
    const a = adresse(r, c);
    if (setze(a, value.trim())) melde(`${a} geändert`);
  }

  function beginne(text) {
    zielAdresse = aktivAdresse;
    bearbeiten = true;
    if (text !== undefined) entwurf = text;
    const el = formelEingabe;
    el?.focus();
    queueMicrotask(() => el?.setSelectionRange(entwurf.length, entwurf.length));
  }
  /** @param {'unten' | 'rechts' | 'bleibt' | 'keine'} richtung */
  function uebernimm(richtung) {
    if (!bearbeiten) return;
    bearbeiten = false;
    bezugZuletzt = null;
    const ziel = zelleAus(zielAdresse);
    if (setze(zielAdresse, entwurf.trim())) melde(`${zielAdresse} geändert`);
    if (!ziel || richtung === 'keine') return;
    if (richtung === 'unten') waehle(ziel.r + 1, ziel.c);
    else if (richtung === 'rechts') waehle(ziel.r, ziel.c + 1);
    else waehle(ziel.r, ziel.c);
  }
  function verwirf() {
    bearbeiten = false;
    bezugZuletzt = null;
    entwurf = blatt.zellen[aktivAdresse] ?? '';
    waehle(aktiv.r, aktiv.c);
  }
  function springe(text) {
    const s = spanneAus(text.trim());
    if (!s || s.r1 >= ZEILEN || s.c1 >= SPALTEN) {
      melde(`"${text}" ist keine Zelle im Blatt (A1 bis ${adresse(ZEILEN - 1, SPALTEN - 1)})`, 'warn');
      waehle(aktiv.r, aktiv.c);
      return;
    }
    waehleSpanne(s);
  }

  // Zeigen: tippt man eine Formel (in der Zelle oder in der Formelzeile), setzt ein Klick ins Raster den Bezug ein,
  // Umschalt-Klick erweitert ihn zum Bereich. Der Fokus bleibt dabei im Feld.
  /** @type {{ start: number, ende: number, adresse: string } | null} */
  let bezugZuletzt = null;
  let schluckeKlick = false;
  const zeigt = $derived((bearbeiten && entwurf.startsWith('=')) || !!zellEingabe?.text.startsWith('='));

  /** @param {PointerEvent | MouseEvent} e */
  function zeigeBezug(e) {
    if (!zeigt) return;
    const td = /** @type {HTMLElement} */ (e.target).closest('td[data-zelle]');
    if (!td || td.querySelector('input')) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.type !== 'pointerdown') return;
    schluckeKlick = true;
    const [r, c] = /** @type {string} */ (td.getAttribute('data-zelle')).split('-').map(Number);
    const inZelle = !!zellEingabe;
    const el = inZelle ? /** @type {HTMLInputElement | null} */ (raster?.querySelector('td[data-zelle] input') ?? null) : formelEingabe;
    if (!el) return;
    const alt = inZelle ? (zellEingabe?.text ?? '') : entwurf;
    const a = adresse(r, c);
    const pos = el.selectionStart ?? alt.length;
    let anfang = pos;
    let ende = el.selectionEnd ?? pos;
    let text = a;
    if (bezugZuletzt && bezugZuletzt.ende === pos) {
      anfang = bezugZuletzt.start;
      ende = bezugZuletzt.ende;
      if (e.shiftKey) text = `${bezugZuletzt.adresse}:${a}`;
    }
    const neu = alt.slice(0, anfang) + text + alt.slice(ende);
    if (inZelle && zellEingabe) zellEingabe = { ...zellEingabe, text: neu };
    else entwurf = neu;
    bezugZuletzt = { start: anfang, ende: anfang + text.length, adresse: e.shiftKey && bezugZuletzt ? bezugZuletzt.adresse : a };
    const caret = anfang + text.length;
    // Im Feld der Zelle setzt das Raster die Marke ans Ende und rollt dorthin; steht der Bezug mitten im Text, kommt
    // die Marke danach an seine Stelle
    if (inZelle && caret === neu.length) {
      tick().then(() => el.focus());
      return;
    }
    tick().then(() =>
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(caret, caret);
      }),
    );
  }
  /** @param {MouseEvent} e */
  function schlucke(e) {
    if (!schluckeKlick) return;
    schluckeKlick = false;
    e.preventDefault();
    e.stopPropagation();
  }

  /** Tasten im Raster, die nicht in den Menüs stehen: Entf leert, Tab geht nach rechts (Bearbeiten führt das Raster) */
  /** @param {KeyboardEvent} e */
  function rasterTaste(e) {
    if (!(/** @type {HTMLElement} */ (e.target).matches('td[data-zelle]'))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      befehl('leeren');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      waehle(aktiv.r, aktiv.c + (e.shiftKey ? -1 : 1));
    }
  }

  // ---------- Meldungen und Speichern ----------
  let meldung = $state('');
  let meldungTon = $state(/** @type {'normal' | 'warn' | 'gefahr'} */ ('normal'));
  function melde(text, ton = /** @type {'normal' | 'warn' | 'gefahr'} */ ('normal')) {
    meldung = '';
    queueMicrotask(() => {
      meldung = text;
      meldungTon = ton;
    });
  }
  let gespeichert = $state('09:41');
  const stand = $derived(JSON.stringify(mappe.blaetter));
  let gespeicherterStand = $state(JSON.stringify(mappe.blaetter));
  const geaendert = $derived(stand !== gespeicherterStand);
  function speichere() {
    gespeicherterStand = stand;
    gespeichert = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    melde(`Gespeichert um ${gespeichert}`);
  }

  // ---------- Funktionen einfügen ----------
  /** Bereich für eine Funktion: die gewählte Spanne, sonst die Zahlen über der Zelle, sonst links daneben */
  function bereichFuer() {
    if (!einzeln) return spanneText(wahl);
    const { r, c } = aktiv;
    let o = r - 1;
    while (o >= 0 && typeof werte[adresse(o, c)] === 'number') o--;
    if (o < r - 1) return `${adresse(o + 1, c)}:${adresse(r - 1, c)}`;
    let l = c - 1;
    while (l >= 0 && typeof werte[adresse(r, l)] === 'number') l--;
    if (l < c - 1) return `${adresse(r, l + 1)}:${adresse(r, c - 1)}`;
    return '';
  }
  function fuegeFunktionEin(name) {
    const bereich = bereichFuer();
    if (!einzeln) {
      // Ergebnis unter die Spanne schreiben, Spalte für Spalte
      const unter = wahl.r1 + 1;
      if (unter >= ZEILEN) return melde('Unter der Auswahl ist kein Platz für das Ergebnis', 'warn');
      for (let c = wahl.c0; c <= wahl.c1; c++) {
        setze(adresse(unter, c), `=${name}(${adresse(wahl.r0, c)}:${adresse(wahl.r1, c)})`, `${name} einfügen`);
      }
      waehle(unter, wahl.c0);
      return melde(`${name} unter ${spanneText(wahl)} eingefügt`);
    }
    beginne(`=${name}(${bereich}${name === 'RUNDEN' ? ';2' : ''})`);
  }

  // ---------- Befehle (Menüs, Leisten, Kontextmenüs, Tasten) ----------
  const ZAHLFORMATE = [
    { value: 'standard', label: 'Standard' },
    { value: 'zahl', label: 'Zahl' },
    { value: 'waehrung', label: 'Währung' },
    { value: 'prozent', label: 'Prozent' },
  ];
  const AUSRICHTUNGEN = [
    { value: 'auto', label: 'Automatisch', icon: 'wand-magic-sparkles', title: 'Zahlen rechts, Text links' },
    { value: 'links', label: 'Links', icon: 'align-left' },
    { value: 'mitte', label: 'Mitte', icon: 'align-center' },
    { value: 'rechts', label: 'Rechts', icon: 'align-right' },
  ];
  const hatFormeln = $derived(adressenIn(wahl).some((a) => blatt.zellen[a]?.startsWith('=')));
  const sortGrund = $derived(einzeln ? 'Erst einen Bereich mit mehreren Zeilen wählen' : hatFormeln ? 'Im Bereich stehen Formeln; nur Werte lassen sich sortieren' : '');

  let formelzeileZeigen = $state(true);
  let formatleisteZeigen = $state(true);
  let tafelnZu = $state(false);
  let diagrammReiter = $state('diagramm');
  let tafel2Reiter = $state('format');
  let werteZeigen = $state(false);
  let kuerzelOffen = $state(false);
  let umbenennenOffen = $state(false);
  let umbenennenId = $state('');
  let neuerName = $state('');
  let loeschenOffen = $state(false);
  let loeschenId = $state('');
  let fensterZu = $state(/** @type {'' | 'geschlossen' | 'minimiert'} */ (''));
  let maximiert = $state(true);

  const zellenText = (n) => (n === 1 ? '1 Zelle' : `${n.toLocaleString('de-DE')} Zellen`);

  function befehl(id) {
    switch (id) {
      case 'rueckgaengig': {
        const was = rueckgaengig();
        if (was) melde(`Rückgängig: ${was}`);
        break;
      }
      case 'wiederholen': {
        const was = wiederholen();
        if (was) melde(`Wiederholt: ${was}`);
        break;
      }
      case 'kopieren':
        melde(`Kopiert: ${zellenText(kopiere(wahl))} aus ${namenfeld}`);
        break;
      case 'ausschneiden':
        melde(`Ausgeschnitten: ${zellenText(kopiere(wahl, true))} aus ${namenfeld}, mit Einfügen ablegen`);
        break;
      case 'einfuegen': {
        if (!hatAblage()) return melde('Die Zwischenablage ist leer; erst kopieren oder ausschneiden', 'warn');
        const n = einfuege({ r: wahl.r0, c: wahl.c0 });
        melde(`Eingefügt: ${zellenText(n)} ab ${adresse(wahl.r0, wahl.c0)}`);
        break;
      }
      case 'leeren': {
        const n = leere(wahl, `Inhalte löschen in ${namenfeld}`);
        if (n) melde(`${zellenText(n)} geleert`);
        break;
      }
      case 'alles':
        waehleSpanne({ r0: 0, c0: 0, r1: ZEILEN - 1, c1: SPALTEN - 1 });
        break;
      case 'gehezu':
        if (!formelzeileZeigen) formelzeileZeigen = true;
        tick().then(() => namenEingabe?.select());
        break;
      case 'summe':
      case 'mittelwert':
      case 'min':
      case 'max':
      case 'anzahl':
        fuegeFunktionEin(id.toUpperCase());
        break;
      case 'diagramm-aus-wahl':
        diagrammAusWahl();
        break;
      case 'format-standard':
      case 'format-zahl':
      case 'format-waehrung':
      case 'format-prozent':
        setzeFormat(id.slice(7));
        break;
      case 'dez-mehr':
        formatiere(wahl, (f) => ({ art: f.art === 'standard' ? 'zahl' : f.art, dez: Math.min(6, (f.dez ?? 2) + 1) }), 'Dezimalstelle mehr');
        break;
      case 'dez-weniger':
        formatiere(wahl, (f) => ({ art: f.art === 'standard' ? 'zahl' : f.art, dez: Math.max(0, (f.dez ?? 2) - 1) }), 'Dezimalstelle weniger');
        break;
      case 'ausrichtung-auto':
      case 'ausrichtung-links':
      case 'ausrichtung-mitte':
      case 'ausrichtung-rechts':
        setzeAusrichtung(id.slice(12));
        break;
      case 'fett': {
        const fett = !aktivFormat.fett;
        formatiere(wahl, { fett }, fett ? 'Fett' : 'Fett aus');
        melde(`${namenfeld}: ${fett ? 'fett' : 'normale Schrift'}`);
        break;
      }
      case 'tausender':
        formatiere(wahl, { tausender: aktivFormat.tausender === false }, 'Tausenderpunkt');
        break;
      case 'sort-auf':
      case 'sort-ab':
        if (sortGrund) return melde(sortGrund, 'warn');
        sortiere(wahl, id === 'sort-auf' ? 'auf' : 'ab', werte);
        melde(`${namenfeld} ${id === 'sort-auf' ? 'aufsteigend' : 'absteigend'} nach Spalte ${spalte(wahl.c0)} sortiert`);
        break;
      case 'blatt-neu': {
        const b = neuesBlatt();
        zeigeBlatt(b.id, ERSTES);
        melde(`${b.name} angelegt`);
        break;
      }
      case 'blatt-umbenennen':
        frageName(mappe.aktiv);
        break;
      case 'blatt-loeschen':
        frageLoeschen(mappe.aktiv);
        break;
      case 'speichern':
        speichere();
        break;
      case 'csv':
        exportiereCsv();
        break;
      case 'formelzeile':
        formelzeileZeigen = !formelzeileZeigen;
        break;
      case 'formatleiste':
        formatleisteZeigen = !formatleisteZeigen;
        break;
      case 'tafeln':
        tafelnZu = !tafelnZu;
        break;
      case 'hell':
        setTheme('light');
        break;
      case 'dunkel':
        setTheme('dark');
        break;
      case 'system':
        setTheme('system');
        break;
      case 'schrift-gross':
        stepScale(1);
        break;
      case 'schrift-klein':
        stepScale(-1);
        break;
      case 'schrift-normal':
        stepScale(0);
        break;
      case 'kuerzel':
        kuerzelOffen = true;
        break;
      case 'funktionen':
      case 'format-tafel':
        tafelnZu = false;
        tafel2Reiter = id === 'funktionen' ? 'funktionen' : 'format';
        break;
    }
  }

  function setzeFormat(art) {
    const name = ZAHLFORMATE.find((f) => f.value === art)?.label ?? art;
    formatiere(wahl, { art }, `Zahlformat ${name}`);
    melde(`${namenfeld}: Zahlformat ${name}`);
  }

  function setzeAusrichtung(lage) {
    const name = AUSRICHTUNGEN.find((a) => a.value === lage)?.label ?? lage;
    formatiere(wahl, { ausrichtung: lage }, `Ausrichtung ${name}`);
    melde(`${namenfeld}: Ausrichtung ${name}`);
  }

  function exportiereCsv() {
    const zeilenText = [];
    let letzte = 0;
    for (let r = 0; r < ZEILEN; r++) for (let c = 0; c < SPALTEN; c++) if (werte[adresse(r, c)] != null) letzte = Math.max(letzte, r);
    for (let r = 0; r <= letzte; r++) {
      zeilenText.push(Array.from({ length: SPALTEN }, (_, c) => zeige(werte[adresse(r, c)], formatVon(blatt, adresse(r, c)))).join(';').replace(/;+$/, ''));
    }
    try {
      navigator.clipboard?.writeText(zeilenText.join('\n')).catch(() => {});
    } catch {}
    melde(`${blatt.name}: ${letzte + 1} Zeilen als CSV (Semikolon) in der Zwischenablage`);
  }

  function frageName(id) {
    umbenennenId = id;
    neuerName = blattVon(id)?.name ?? '';
    umbenennenOffen = true;
  }
  const nameFehler = $derived(
    !neuerName.trim() ? 'Der Name darf nicht leer sein' : mappe.blaetter.some((b) => b.id !== umbenennenId && b.name === neuerName.trim()) ? 'Diesen Namen trägt schon ein anderes Blatt' : '',
  );
  function bestaetigeName() {
    if (nameFehler) return;
    benenne(umbenennenId, neuerName.trim());
    umbenennenOffen = false;
  }
  function frageLoeschen(id) {
    if (mappe.blaetter.length === 1) return melde('Das letzte Blatt bleibt; eine Mappe braucht mindestens ein Blatt', 'warn');
    loeschenId = id;
    loeschenOffen = true;
  }
  const loeschBlatt = $derived(blattVon(loeschenId));
  const loeschFolgen = $derived.by(() => {
    if (!loeschBlatt) return [];
    const n = Object.keys(loeschBlatt.zellen).length;
    const formeln = Object.values(loeschBlatt.zellen).filter((v) => v.startsWith('=')).length;
    return [
      { label: `${n} gefüllte Zellen, davon ${formeln} Formeln`, path: `Übersicht 2026 / ${loeschBlatt.name}`, icon: 'table-cells' },
      { label: 'Diagramm des Blatts', path: `${loeschBlatt.diagramm.kategorien}, ${loeschBlatt.diagramm.reihen}`, icon: 'chart-column' },
    ];
  });

  // ---------- Diagramm ----------
  const diagramm = $derived.by(() => {
    const k = spanneAus(blatt.diagramm.kategorien);
    const r = spanneAus(blatt.diagramm.reihen);
    if (!k || !r) return { kategorien: [], reihen: [] };
    const kopf = r.r0;
    const kategorien = [];
    for (let z = kopf + 1; z <= r.r1; z++) kategorien.push(String(zeige(werte[adresse(z, k.c0)], formatVon(blatt, adresse(z, k.c0))) || `Zeile ${z + 1}`));
    const reihen = [];
    for (let c = r.c0; c <= r.c1; c++) {
      const name = werte[adresse(kopf, c)];
      const w = [];
      for (let z = kopf + 1; z <= r.r1; z++) {
        const v = werte[adresse(z, c)];
        w.push(typeof v === 'number' ? v : null);
      }
      reihen.push({ name: typeof name === 'string' ? name : `Spalte ${spalte(c)}`, werte: w });
    }
    return { kategorien, reihen };
  });
  let kategorienText = $state('');
  let reihenText = $state('');
  $effect(() => {
    kategorienText = blatt.diagramm.kategorien;
    reihenText = blatt.diagramm.reihen;
  });
  const kategorienFehler = $derived(spanneAus(kategorienText) ? '' : 'Bereich wie A1:A9 angeben');
  const reihenFehler = $derived(spanneAus(reihenText) ? '' : 'Bereich wie B1:D9 angeben');
  function uebernimmDiagrammBereich() {
    if (kategorienFehler || reihenFehler) return;
    setzeDiagramm({ kategorien: spanneText(/** @type {any} */ (spanneAus(kategorienText))), reihen: spanneText(/** @type {any} */ (spanneAus(reihenText))) });
  }
  function diagrammAusWahl() {
    if (einzeln || wahl.c0 === wahl.c1) return melde('Für ein Diagramm einen Bereich mit Beschriftung links und Zahlen rechts wählen', 'warn');
    setzeDiagramm({
      kategorien: spanneText({ r0: wahl.r0, c0: wahl.c0, r1: wahl.r1, c1: wahl.c0 }),
      reihen: spanneText({ r0: wahl.r0, c0: wahl.c0 + 1, r1: wahl.r1, c1: wahl.c1 }),
    });
    tafelnZu = false;
    diagrammReiter = 'diagramm';
    melde(`Diagramm zeigt jetzt ${namenfeld}`);
  }

  // ---------- Menüs ----------
  const menues = $derived([
    {
      label: 'Datei',
      items: [
        { id: 'blatt-neu', label: 'Neues Blatt', icon: 'square-plus', iconVariant: 'regular', shortcut: '⇧⌘N' },
        { id: 'blatt-umbenennen', label: 'Blatt umbenennen …' },
        { id: 'blatt-loeschen', label: 'Blatt löschen …', icon: 'trash-can', iconVariant: 'regular', disabled: mappe.blaetter.length === 1, reason: 'Das letzte Blatt bleibt' },
        { type: 'separator' },
        { id: 'speichern', label: 'Speichern', icon: 'floppy-disk', iconVariant: 'regular', shortcut: '⌘S' },
        { id: 'csv', label: 'Blatt als CSV kopieren', icon: 'file-csv' },
      ],
    },
    {
      label: 'Bearbeiten',
      items: [
        { id: 'rueckgaengig', label: verlauf.kannZurueck ? `Rückgängig: ${verlauf.letzter}` : 'Rückgängig', icon: 'rotate-left', shortcut: '⌘Z', disabled: !verlauf.kannZurueck, reason: 'Noch nichts geändert' },
        { id: 'wiederholen', label: verlauf.kannVor ? `Wiederholen: ${verlauf.naechster}` : 'Wiederholen', icon: 'rotate-right', shortcut: '⇧⌘Z', disabled: !verlauf.kannVor, reason: 'Nichts zum Wiederholen' },
        { type: 'separator' },
        { id: 'ausschneiden', label: 'Ausschneiden', icon: 'scissors', shortcut: '⌘X' },
        { id: 'kopieren', label: 'Kopieren', icon: 'copy', iconVariant: 'regular', shortcut: '⌘C' },
        { id: 'einfuegen', label: 'Einfügen', icon: 'paste', shortcut: '⌘V', disabled: !hatAblage(), reason: 'Die Zwischenablage ist leer' },
        { id: 'leeren', label: 'Inhalte löschen', icon: 'eraser', shortcut: 'Entf' },
        { type: 'separator' },
        { id: 'alles', label: 'Alles auswählen', shortcut: '⌘A' },
        { id: 'gehezu', label: 'Gehe zu …', icon: 'location-crosshairs', shortcut: '⌘G' },
      ],
    },
    {
      label: 'Ansicht',
      items: [
        { id: 'formatleiste', label: 'Formatleiste', checked: formatleisteZeigen },
        { id: 'formelzeile', label: 'Formelzeile', checked: formelzeileZeigen },
        { id: 'tafeln', label: 'Tafeln', checked: !tafelnZu },
        { type: 'separator' },
        { type: 'header', label: 'Darstellung' },
        { id: 'hell', label: 'Hell', radio: true, checked: prefs.theme === 'light' },
        { id: 'dunkel', label: 'Dunkel', radio: true, checked: prefs.theme === 'dark' },
        { id: 'system', label: 'System', radio: true, checked: prefs.theme === 'system' },
        { type: 'separator' },
        { id: 'schrift-gross', label: 'Schrift größer', shortcut: '⌥⌘+', disabled: prefs.scale >= 1.6, reason: 'Größte Stufe erreicht' },
        { id: 'schrift-klein', label: 'Schrift kleiner', shortcut: '⌥⌘-', disabled: prefs.scale <= 0.8, reason: 'Kleinste Stufe erreicht' },
        { id: 'schrift-normal', label: 'Schrift normal', shortcut: '⌥⌘0', disabled: prefs.scale === 1, reason: 'Schon in normaler Größe' },
      ],
    },
    {
      label: 'Einfügen',
      items: [
        { id: 'summe', label: 'Summe', icon: 'plus', shortcut: '⌥=' },
        { id: 'mittelwert', label: 'Mittelwert' },
        { id: 'min', label: 'Minimum' },
        { id: 'max', label: 'Maximum' },
        { id: 'anzahl', label: 'Anzahl' },
        { type: 'separator' },
        { id: 'diagramm-aus-wahl', label: 'Diagramm aus Auswahl', icon: 'chart-column', disabled: einzeln, reason: 'Erst einen Bereich wählen' },
      ],
    },
    {
      label: 'Format',
      items: [
        { type: 'header', label: 'Zahlformat' },
        ...ZAHLFORMATE.map((f) => ({ id: `format-${f.value}`, label: f.label, radio: true, checked: aktivFormat.art === f.value })),
        { type: 'separator' },
        { id: 'dez-mehr', label: 'Dezimalstelle mehr', disabled: aktivFormat.art !== 'standard' && aktivFormat.dez >= 6, reason: 'Höchstens 6 Stellen' },
        { id: 'dez-weniger', label: 'Dezimalstelle weniger', disabled: aktivFormat.art !== 'standard' && aktivFormat.dez <= 0, reason: 'Keine Nachkommastellen mehr' },
        { id: 'tausender', label: 'Tausenderpunkt', checked: aktivFormat.tausender !== false },
        { type: 'separator' },
        { type: 'header', label: 'Ausrichtung' },
        ...AUSRICHTUNGEN.map((a) => ({ id: `ausrichtung-${a.value}`, label: a.label, radio: true, checked: (aktivFormat.ausrichtung ?? 'auto') === a.value })),
        { type: 'separator' },
        { id: 'fett', label: 'Fett', icon: 'bold', shortcut: '⌘B', checked: !!aktivFormat.fett },
        { id: 'format-tafel', label: 'Format-Tafel', icon: 'sliders' },
      ],
    },
    {
      label: 'Daten',
      items: [
        { id: 'sort-auf', label: 'Aufsteigend sortieren', icon: 'arrow-down-a-z', disabled: !!sortGrund, reason: sortGrund },
        { id: 'sort-ab', label: 'Absteigend sortieren', icon: 'arrow-up-z-a', disabled: !!sortGrund, reason: sortGrund },
      ],
    },
    {
      label: 'Hilfe',
      items: [
        { id: 'kuerzel', label: 'Tastenkürzel', icon: 'keyboard', iconVariant: 'regular', shortcut: '⌘/' },
        { id: 'funktionen', label: 'Funktionen', icon: 'square-root-variable' },
      ],
    },
  ]);

  const rasterKontext = $derived([
    { id: 'ausschneiden', label: 'Ausschneiden', icon: 'scissors', shortcut: '⌘X' },
    { id: 'kopieren', label: 'Kopieren', icon: 'copy', iconVariant: 'regular', shortcut: '⌘C' },
    { id: 'einfuegen', label: 'Einfügen', icon: 'paste', shortcut: '⌘V', disabled: !hatAblage(), reason: 'Die Zwischenablage ist leer' },
    { id: 'leeren', label: 'Inhalte löschen', icon: 'eraser', shortcut: 'Entf' },
    { type: 'separator' },
    { id: 'summe', label: 'Summe einfügen', icon: 'plus', shortcut: '⌥=' },
    {
      id: 'zahlformat',
      label: 'Zahlformat',
      items: ZAHLFORMATE.map((f) => ({ id: `format-${f.value}`, label: f.label, radio: true, checked: aktivFormat.art === f.value })),
    },
    { type: 'separator' },
    { id: 'sort-auf', label: 'Aufsteigend sortieren', icon: 'arrow-down-a-z', disabled: !!sortGrund, reason: sortGrund },
    { id: 'diagramm-aus-wahl', label: 'Diagramm aus Auswahl', icon: 'chart-column', disabled: einzeln, reason: 'Erst einen Bereich wählen' },
  ]);

  /** Rechtsklick auf eine Zelle außerhalb der Auswahl wählt sie zuerst */
  function vorKontext(e) {
    const td = /** @type {HTMLElement} */ (e.target).closest?.('td[data-zelle]');
    if (!td) return;
    const [r, c] = /** @type {string} */ (td.getAttribute('data-zelle')).split('-').map(Number);
    if (r < wahl.r0 || r > wahl.r1 || c < wahl.c0 || c > wahl.c1) waehle(r, c);
  }

  let reiterZiel = $state('');
  const reiterKontext = $derived([
    { id: 'blatt-umbenennen', label: 'Umbenennen …', icon: 'pen', },
    { id: 'blatt-neu', label: 'Neues Blatt', icon: 'square-plus', iconVariant: 'regular', shortcut: '⇧⌘N' },
    { type: 'separator' },
    { id: 'blatt-loeschen', label: 'Blatt löschen …', icon: 'trash-can', iconVariant: 'regular', disabled: mappe.blaetter.length === 1, reason: 'Das letzte Blatt bleibt' },
  ]);
  function vorReiterKontext(e) {
    const reiter = /** @type {HTMLElement} */ (e.target).closest?.('[data-reiter]');
    const liste = reiter ? [...(reiter.parentElement?.children ?? [])] : [];
    reiterZiel = reiter ? (mappe.blaetter[liste.indexOf(reiter)]?.id ?? mappe.aktiv) : mappe.aktiv;
  }
  function reiterBefehl(entry) {
    if (entry.id === 'blatt-umbenennen') frageName(reiterZiel);
    else if (entry.id === 'blatt-loeschen') frageLoeschen(reiterZiel);
    else befehl(entry.id);
  }

  const kuerzelGruppen = [
    {
      title: 'Zellen',
      items: [
        { label: 'Zelle bearbeiten', keys: 'F2' },
        { label: 'Übernehmen, nach unten', keys: 'Enter' },
        { label: 'Übernehmen, nach rechts', keys: 'Tab' },
        { label: 'Bearbeiten verwerfen', keys: 'Esc' },
        { label: 'Auswahl erweitern', keys: ['⇧', 'Pfeiltaste'] },
        { label: 'Inhalte löschen', keys: 'Entf' },
        { label: 'Summe einfügen', keys: ['⌥', '='] },
        { label: 'Fett', keys: '⌘B' },
      ],
    },
    {
      title: 'Bearbeiten',
      items: [
        { label: 'Rückgängig', keys: '⌘Z' },
        { label: 'Wiederholen', keys: '⇧⌘Z' },
        { label: 'Kopieren', keys: '⌘C' },
        { label: 'Ausschneiden', keys: '⌘X' },
        { label: 'Einfügen', keys: '⌘V' },
        { label: 'Alles auswählen', keys: '⌘A' },
        { label: 'Gehe zu', keys: '⌘G' },
      ],
    },
    {
      title: 'Mappe und Ansicht',
      items: [
        { label: 'Neues Blatt', keys: '⇧⌘N' },
        { label: 'Speichern', keys: '⌘S' },
        { label: 'Schrift größer', keys: ['⌥', '⌘', '+'] },
        { label: 'Schrift kleiner', keys: ['⌥', '⌘', '-'] },
        { label: 'Menüleiste', keys: 'F10' },
        { label: 'Tastenkürzel', keys: '⌘/' },
      ],
    },
  ];

  const modus = $derived(zeigt ? 'Zeigen' : bearbeiten ? 'Eingeben' : 'Bereit');
  const reiter = $derived(mappe.blaetter.map((b) => ({ id: b.id, name: b.name, icon: 'table-cells', closable: mappe.blaetter.length > 1 })));
</script>

<DemoKit
  title="{design.name} · Tabellenkalkulation"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/tabelle/"
  darkClass={design.darkClass}
  {elements}
/>

<main class={['fixed inset-0 flex min-h-0 flex-col bg-at-grund', !maximiert && 'p-at-l12']}>
  {#if fensterZu}
    <div class="grid flex-1 place-items-center">
      <EmptyState icon="table-cells" title={fensterZu === 'geschlossen' ? 'Übersicht 2026 ist geschlossen' : 'Übersicht 2026 ist minimiert'} text="Die Mappe bleibt mit allen Änderungen erhalten.">
        {#snippet action()}<Button variant="primary" icon="table-cells" onclick={() => (fensterZu = '')}>Wieder öffnen</Button>{/snippet}
      </EmptyState>
    </div>
  {:else}
    <WindowFrame
      title="Übersicht 2026 · {blatt.name}{geaendert ? ' (geändert)' : ''}"
      app="Tabelle"
      appIcon="table-cells"
      bind:maximized={maximiert}
      onminimize={() => (fensterZu = 'minimiert')}
      onclose={() => (fensterZu = 'geschlossen')}
      class="min-h-0 flex-1"
    >
      <MenuBar menus={menues} shortcuts onselect={(_, entry) => befehl(entry.id)} onblocked={(_, entry) => melde(`${entry.label}: ${entry.reason}`, 'warn')}>
        {#snippet end()}
          <span class="inline-flex items-center gap-at-l5 whitespace-nowrap text-at-text-3" title={geaendert ? 'Ungesicherte Änderungen, mit ⌘S speichern' : `Gespeichert um ${gespeichert}`}>
            <Icon name={geaendert ? 'pen' : 'cloud-arrow-up'} class={geaendert ? 'text-at-akzent' : 'text-at-gut'} />
            {#if geaendert}Geändert{:else}Gespeichert <span class="font-at-zahl">{gespeichert}</span>{/if}
          </span>
          <Button variant="primary" icon="floppy-disk" iconVariant="regular" disabled={!geaendert} reason="Alles ist gespeichert" onclick={speichere}>Speichern</Button>
        {/snippet}
      </MenuBar>

      {#if formatleisteZeigen}
        <Toolbar label="Formatleiste">
          <IconButton label="Rückgängig" icon="rotate-left" shortcut="⌘Z" disabled={!verlauf.kannZurueck} reason="Noch nichts geändert" onclick={() => befehl('rueckgaengig')} />
          <IconButton label="Wiederholen" icon="rotate-right" shortcut="⇧⌘Z" disabled={!verlauf.kannVor} reason="Nichts zum Wiederholen" onclick={() => befehl('wiederholen')} />
          <Divider orientation="vertical" class="mx-0" />
          <span class="inline-flex items-center gap-at-l1">
            <IconButton label="Ausschneiden" icon="scissors" shortcut="⌘X" onclick={() => befehl('ausschneiden')} />
            <IconButton label="Kopieren" icon="copy" iconVariant="regular" shortcut="⌘C" onclick={() => befehl('kopieren')} />
            <IconButton label="Einfügen" icon="paste" shortcut="⌘V" disabled={!hatAblage()} reason="Die Zwischenablage ist leer" onclick={() => befehl('einfuegen')} />
          </span>
          <Divider orientation="vertical" class="mx-0" />
          <span class="inline-flex flex-none items-center gap-at-l6">
            <span class="at-beschriftung text-at-text-2">Zahlformat:</span>
            <Select label="Zahlformat" width="b120" value={aktivFormat.art} options={ZAHLFORMATE} onchange={setzeFormat} />
          </span>
          <span class="inline-flex items-center gap-at-l1">
            <IconButton label="Währung" icon="euro-sign" pressed={aktivFormat.art === 'waehrung'} onclick={() => setzeFormat(aktivFormat.art === 'waehrung' ? 'standard' : 'waehrung')} />
            <IconButton label="Prozent" icon="percent" pressed={aktivFormat.art === 'prozent'} onclick={() => setzeFormat(aktivFormat.art === 'prozent' ? 'standard' : 'prozent')} />
            <ToggleButton size="sm" pressed={aktivFormat.tausender !== false} onchange={() => befehl('tausender')} title="Tausenderpunkt">1.000</ToggleButton>
          </span>
          <span class="inline-flex items-center gap-at-l1">
            <Button size="sm" onclick={() => befehl('dez-mehr')} title="Dezimalstelle mehr">,0 +</Button>
            <Button size="sm" onclick={() => befehl('dez-weniger')} title="Dezimalstelle weniger">,0 -</Button>
          </span>
          <Divider orientation="vertical" class="mx-0" />
          <Button size="sm" icon="plus" onclick={() => befehl('summe')} title="Summe einfügen (⌥=)">Summe</Button>
          <span class="inline-flex items-center gap-at-l1">
            <IconButton label="Aufsteigend sortieren" icon="arrow-down-a-z" disabled={!!sortGrund} reason={sortGrund} onclick={() => befehl('sort-auf')} />
            <IconButton label="Absteigend sortieren" icon="arrow-up-z-a" disabled={!!sortGrund} reason={sortGrund} onclick={() => befehl('sort-ab')} />
          </span>
          <Button size="sm" icon="chart-column" disabled={einzeln} reason="Erst einen Bereich wählen" onclick={diagrammAusWahl}>Diagramm aus Auswahl</Button>
        </Toolbar>
      {/if}

      {#if formelzeileZeigen}
        <Formelzeile
          name={namenfeld}
          bind:entwurf
          bind:eingabe={formelEingabe}
          bind:namenEingabe
          {bearbeiten}
          onname={springe}
          onstart={() => !bearbeiten && beginne()}
          oncommit={uebernimm}
          oncancel={verwirf}
        />
      {/if}

      <div class="flex min-h-0 flex-1">
        <div class="relative flex min-h-0 min-w-0 flex-1 flex-col">
          <ContextMenu items={rasterKontext} label="Zellen" onopen={vorKontext} onselect={(e) => befehl(e.id)} class="flex min-h-0 flex-1 flex-col">
            <!-- Tasten und Zeigen gehören zum Raster; die Zellen selbst sind die Bedienelemente -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
              bind:this={raster}
              class="flex min-h-0 flex-1 flex-col"
              onkeydown={rasterTaste}
              onpointerdowncapture={zeigeBezug}
              onmousedowncapture={zeigeBezug}
              onclickcapture={schlucke}
            >
              <DataGrid
                bind:this={gitter}
                columns={spalten}
                rows={zeilen}
                label="Zellen von {blatt.name}"
                bind:active={aktiv}
                bind:anchor={anker}
                bind:editing={zellEingabe}
                editable
                editValue={rohText}
                onedit={zelleUebernehmen}
                cellClass={zellKlasse}
                cellAlign={zellLage}
                class="min-h-0 flex-1 border-0"
              />
            </div>
          </ContextMenu>
          <ContextMenu items={reiterKontext} label="Blätter" onopen={vorReiterKontext} onselect={reiterBefehl}>
            <DocumentTabs tabs={reiter} value={mappe.aktiv} label="Blätter" placement="bottom" onchange={oeffneBlatt} onclose={frageLoeschen}>
              {#snippet end()}
                <IconButton label="Neues Blatt" icon="plus" shortcut="⇧⌘N" onclick={() => befehl('blatt-neu')} />
              {/snippet}
            </DocumentTabs>
          </ContextMenu>
          <SheetDialog
            bind:open={loeschenOffen}
            title="Blatt löschen"
            message="Das Blatt {loeschBlatt?.name ?? ''} wird mit allen Zellen entfernt. Rückgängig holt es zurück."
            items={loeschFolgen}
            confirmLabel="Blatt löschen"
            tone="danger"
            onconfirm={() => {
              const name = loeschBlatt?.name;
              entferneBlatt(loeschenId);
              zeigeBlatt(mappe.aktiv, ERSTES);
              melde(`Blatt ${name} gelöscht; ⌘Z holt es zurück`);
            }}
          />
        </div>

          <PanelDock bind:collapsed={tafelnZu} label="Tafeln der Tabelle">
            <Panel tabs={[{ id: 'diagramm', label: 'Diagramm' }, { id: 'daten', label: 'Daten' }]} bind:active={diagrammReiter}>
              {#snippet children(id)}
                {#if id === 'diagramm'}
                  <Segmented
                    label="Diagrammart"
                    value={blatt.diagramm.art}
                    options={[{ value: 'saeulen', label: 'Säulen', icon: 'chart-column' }, { value: 'linien', label: 'Linien', icon: 'chart-line' }]}
                    onchange={(v) => setzeDiagramm({ art: v })}
                  />
                  <Diagramm kategorien={diagramm.kategorien} reihen={diagramm.reihen} art={blatt.diagramm.art} zeigeWerte={werteZeigen} zahl={zahlFormat} titel="Diagramm {blatt.name}" />
                  <Checkbox label="Werte an Säulen und Punkten" bind:checked={werteZeigen} />
                {:else}
                  <FormRow label="Beschriftung" error={kategorienFehler}>
                    {#snippet children({ id, describedby })}<TextInput {id} {describedby} size="sm" numeric bind:value={kategorienText} error={kategorienFehler} onchange={uebernimmDiagrammBereich} />{/snippet}
                  </FormRow>
                  <FormRow label="Reihen" error={reihenFehler} help="Erste Zeile nennt die Reihen">
                    {#snippet children({ id, describedby })}<TextInput {id} {describedby} size="sm" numeric bind:value={reihenText} error={reihenFehler} onchange={uebernimmDiagrammBereich} />{/snippet}
                  </FormRow>
                  <span class="flex flex-wrap justify-end gap-at-l6">
                    <Button size="sm" icon="object-group" iconVariant="regular" disabled={einzeln} reason="Erst einen Bereich wählen" onclick={diagrammAusWahl}>Aus Auswahl {einzeln ? '' : namenfeld}</Button>
                  </span>
                {/if}
              {/snippet}
            </Panel>
            <Panel tabs={[{ id: 'format', label: 'Format' }, { id: 'funktionen', label: 'Funktionen' }]} bind:active={tafel2Reiter} grow>
              {#snippet children(id)}
                {#if id === 'format'}
                  <p class="m-0 text-at-status text-at-text-2">Gilt für <span class="font-at-zahl text-at-text">{namenfeld}</span></p>
                  <FormRow label="Zahlformat">
                    {#snippet children({ id })}<Select {id} label="Zahlformat" width="voll" value={aktivFormat.art} options={ZAHLFORMATE} onchange={setzeFormat} />{/snippet}
                  </FormRow>
                  <FormRow label="Stellen" group>
                    {#snippet children()}
                      <NumberField
                        label="Dezimalstellen"
                        showLabel={false}
                        value={aktivFormat.dez ?? 2}
                        min={0}
                        max={6}
                        vorgabe={2}
                        width="b46"
                        disabled={aktivFormat.art === 'standard'}
                        reason="Standard zeigt so viele Stellen wie nötig; erst ein Zahlformat wählen"
                        onchange={(v) => formatiere(wahl, { dez: v }, `${v} Dezimalstellen`)}
                      />
                    {/snippet}
                  </FormRow>
                  <FormRow label="Gruppen">
                    {#snippet children()}<Checkbox label="Tausenderpunkt" checked={aktivFormat.tausender !== false} onchange={() => befehl('tausender')} />{/snippet}
                  </FormRow>
                  <FormRow label="Ausrichtung" group>
                    {#snippet children()}
                      <Segmented label="Ausrichtung" iconOnly value={aktivFormat.ausrichtung ?? 'auto'} options={AUSRICHTUNGEN} onchange={setzeAusrichtung} />
                    {/snippet}
                  </FormRow>
                  <FormRow label="Schrift" group>
                    {#snippet children()}
                      <ToggleButton size="sm" icon="bold" pressed={!!aktivFormat.fett} onchange={() => befehl('fett')} title="Fett (⌘B)">Fett</ToggleButton>
                    {/snippet}
                  </FormRow>
                {:else}
                  <Funktionen ziel={einzeln ? aktivAdresse : `die Zeile unter ${namenfeld}`} oninsert={fuegeFunktionEin} />
                {/if}
              {/snippet}
            </Panel>
          </PanelDock>
      </div>

      <StatusBar message={meldung} messageTone={meldungTon} onmessageend={() => (meldung = '')}>
        <StatusItem icon={zeigt ? 'hand-pointer' : bearbeiten ? 'i-cursor' : 'circle-check'}>{modus}</StatusItem>
        {#if kennzahlen.zahlen}
          <StatusItem>Summe <span class={STATUS_VALUE}>{zahlFormat(kennzahlen.summe)}</span></StatusItem>
          <StatusItem prio="mittel">Mittel <span class={STATUS_VALUE}>{zahlFormat(kennzahlen.mittel)}</span></StatusItem>
        {/if}
        <StatusItem prio="nebensache">Anzahl <span class={STATUS_VALUE}>{kennzahlen.anzahl}</span></StatusItem>
        {#snippet end()}
          <StatusItem icon="microchip" title="Rechnet im Browser">Im Browser</StatusItem>
        {/snippet}
      </StatusBar>
    </WindowFrame>
  {/if}
</main>

<Dialog bind:open={kuerzelOffen} title="Tastenkürzel" size="kuerzel">
  <ShortcutList groups={kuerzelGruppen} />
</Dialog>

<Dialog bind:open={umbenennenOffen} title="Blatt umbenennen" size="rueckfrage" onconfirm={bestaetigeName}>
  <FormRow label="Name" error={nameFehler}>
    {#snippet children({ id, describedby })}<TextInput {id} {describedby} bind:value={neuerName} error={nameFehler} />{/snippet}
  </FormRow>
  {#snippet footer()}
    <Button onclick={() => (umbenennenOffen = false)}>Abbrechen</Button>
    <Button variant="primary" disabled={!!nameFehler} reason={nameFehler} onclick={bestaetigeName}>Umbenennen</Button>
  {/snippet}
</Dialog>
