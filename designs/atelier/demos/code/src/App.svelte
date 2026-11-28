<script>
  // Code-Editor im Stil der Werkbank (Vorgabe 5.2): Fensterrahmen, Menüleiste, Leiste der Bereiche (Dateien, Suche,
  // Versionen, Prüfen), Seitentafel mit Teiler, Dokumentreiter mit Punkt für Ungespeichertes, Editor mit Zeilennummern
  // und Hervorhebung (atelier/code-editor), untere Tafel mit Ausgabe, Probleme und Konsole über einem Teiler,
  // Befehlssuche ⇧⌘P, Statuszeile mit Zweig, Änderungen, Problemen, Zeile und Spalte, Einrückung, Kodierung und Sprache
  // (die eigene Fußzeile des Editors ist darum aus). Springen und Markieren über die Schnittstelle des Editors, Suchtreffer
  // als marks, Meldungen mit Stufe. Die Menüleiste führt die Kürzel ihrer Einträge aus.
  // Ansichten: ?seite=dateien|suche|versionen|pruefen&id=<pfad der Datei>; ohne Angabe Dateien und src/main.js.
  import { tick, untrack } from 'svelte';
  import { DemoKit, prefs, setTheme, stepScale } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    WindowFrame,
    MenuBar,
    ToolPalette,
    Panel,
    Splitter,
    TreeView,
    ScrollArea,
    DocumentTabs,
    CodeEditor,
    CommandPalette,
    ContextMenu,
    StatusBar,
    StatusItem,
    Dialog,
    SheetDialog,
    ShortcutList,
    EmptyState,
    Button,
    IconButton,
    TextInput,
    NumberField,
    FormRow,
    Icon,
    STATUS_VALUE,
  } from '@designkatalog/atelier';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { PROJEKT, spracheVon } from './data.js';
  import {
    projekt,
    dateiVon,
    nameVon,
    ungespeichert,
    geaendertSeitStand,
    oeffne,
    schliesse,
    aendere,
    speichere,
    speichereAlle,
    verwirf,
    zurueckAufStand,
    sichere,
    neueDatei,
    loescheDatei,
    pruefe,
    unterschied,
    suche,
    ersetzeAlle,
    ersetzeTreffer,
    START_DATEI,
  } from './lib/projekt.svelte.js';
  import { zeilenAnfang } from './lib/editor.js';
  import Suche from './parts/Suche.svelte';
  import Versionen from './parts/Versionen.svelte';
  import Pruefen from './parts/Pruefen.svelte';
  import Ausgabe from './parts/Ausgabe.svelte';
  import Probleme from './parts/Probleme.svelte';
  import Konsole from './parts/Konsole.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'code' }))];

  // ---------- Ansicht aus der Adresse ----------
  const BEREICHE = [
    { id: 'dateien', label: 'Dateien', icon: 'folder-tree', key: '⇧⌘E' },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass', key: '⇧⌘F' },
    { id: 'versionen', label: 'Versionen', icon: 'code-branch', key: '⌃⇧G' },
    { id: 'pruefen', label: 'Prüfen', icon: 'flask', key: '⇧F5' },
  ];
  const lies = () => {
    const p = new URLSearchParams(location.search);
    const seite = BEREICHE.some((b) => b.id === p.get('seite')) ? /** @type {string} */ (p.get('seite')) : 'dateien';
    const id = p.get('id');
    return { seite, id: id && dateiVon(id) ? id : null };
  };
  const anfang = lies();
  let bereich = $state(anfang.seite);
  if (anfang.id) oeffne(anfang.id);

  function schreibeAdresse() {
    const p = new URLSearchParams(location.search);
    p.delete('seite');
    p.delete('id');
    if (bereich !== 'dateien' || projekt.aktiv !== START_DATEI) {
      p.set('seite', bereich);
      if (projekt.aktiv) p.set('id', projekt.aktiv);
    }
    const ziel = `${location.pathname}${p.size ? `?${p}` : ''}`;
    if (ziel !== `${location.pathname}${location.search}`) history.pushState(null, '', ziel);
  }
  $effect(() => {
    const zurueck = () => {
      const a = lies();
      bereich = a.seite;
      oeffne(a.id ?? START_DATEI);
    };
    addEventListener('popstate', zurueck);
    return () => removeEventListener('popstate', zurueck);
  });
  function zeigeBereich(id) {
    bereich = id;
    seiteOffen = true;
    schreibeAdresse();
  }
  function oeffneDatei(pfad) {
    if (oeffne(pfad)) schreibeAdresse();
  }

  // ---------- Maße der Tafeln (Teiler) ----------
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  let links = $state(Math.round(16.25 * rem()));
  let unten = $state(Math.round(10 * rem()));
  let seiteOffen = $state(true);
  let untenOffen = $state(true);
  let untenReiter = $state('ausgabe');

  // ---------- Dateien, Baum, Reiter ----------
  const aktiveDatei = $derived(dateiVon(projekt.aktiv));
  for (const d of projekt.dateien) projekt.gefaltet[d.pfad] ??= [];

  const baum = $derived.by(() => {
    /** @type {any[]} */
    const wurzel = [];
    for (const d of [...projekt.dateien].sort((a, b) => (a.pfad.includes('/') === b.pfad.includes('/') ? a.pfad.localeCompare(b.pfad, 'de') : a.pfad.includes('/') ? -1 : 1))) {
      const teile = d.pfad.split('/');
      let ebene = wurzel;
      let weg = '';
      teile.slice(0, -1).forEach((t) => {
        weg = weg ? `${weg}/${t}` : t;
        let ordner = ebene.find((n) => n.id === `ordner:${weg}`);
        if (!ordner) {
          ordner = { id: `ordner:${weg}`, label: t, art: 'ordner', children: [] };
          ebene.push(ordner);
        }
        ebene = ordner.children;
      });
      ebene.push({ id: d.pfad, label: teile.at(-1) });
    }
    return wurzel;
  });
  let aufgeklappt = $state(['ordner:src', 'ordner:daten', 'ordner:tests', 'ordner:werkzeuge']);
  const reiter = $derived(
    projekt.reiter.map((p) => {
      const d = dateiVon(p);
      return { id: p, name: nameVon(p), path: p, icon: 'file-code', modified: !!d && ungespeichert(d) };
    }),
  );

  // ---------- Prüfen und Probleme ----------
  const probleme = $derived(projekt.dateien.flatMap((d) => pruefe(d.pfad, d.text).map((p) => ({ ...p, pfad: d.pfad }))));
  const fehlerZahl = $derived(probleme.filter((p) => p.stufe === 'fehler').length);
  const warnZahl = $derived(probleme.filter((p) => p.stufe !== 'fehler').length);
  // Meldungen der aktiven Datei mit ihrer Stufe im Editor; die Prüfung hier deckt JSON schon ab (check aus)
  const meldungenImEditor = $derived(aktiveDatei ? pruefe(aktiveDatei.pfad, aktiveDatei.text).map((p) => ({ line: p.line, message: p.message, level: p.stufe })) : []);

  // ---------- Versionen ----------
  const geaendert = $derived(projekt.dateien.filter(geaendertSeitStand).map((d) => ({ pfad: d.pfad, ...unterschied(d.basis, d.gespeichert) })));
  const offenZahl = $derived(projekt.dateien.filter(ungespeichert).length);
  let beschreibung = $state('');

  // ---------- Suche ----------
  let abfrage = $state('');
  let ersatz = $state('');
  let gross = $state(false);
  let wort = $state(false);
  let umfang = $state('projekt');
  let aktiverTreffer = $state(-1);
  /** @type {HTMLInputElement | undefined} */
  let suchfeld = $state();
  const treffer = $derived(suche(abfrage, { gross, wort }, umfang === 'datei' && projekt.aktiv ? [projekt.aktiv] : undefined));
  $effect(() => {
    abfrage;
    gross;
    wort;
    umfang;
    aktiverTreffer = -1;
  });

  // Suchtreffer der aktiven Datei als Flächen im Editor, der gewählte kräftiger; nur solange die Suche offen ist
  const markenImEditor = $derived(
    !seiteOffen || bereich !== 'suche' ? [] : treffer.flatMap((t, i) => (t.pfad === projekt.aktiv ? [{ start: t.start, end: t.ende, current: i === aktiverTreffer }] : [])),
  );

  // ---------- Editor: Schnittstelle des Bauteils (select, gotoLine, selection) ----------
  /** @type {any} */
  let editor = $state();
  /** @type {HTMLElement | undefined} */
  let editorHuelle = $state();
  /** Stelle der Schreibmarke für die Statuszeile; folgt jeder Änderung der Auswahl im Editor */
  let stelle = $state({ line: 1, col: 1, start: 0, end: 0, text: '' });
  const lese = () => editor?.selection() ?? null;
  $effect(() => {
    const neu = () => {
      if (editorHuelle?.contains(document.activeElement)) stelle = lese() ?? stelle;
    };
    document.addEventListener('selectionchange', neu);
    return () => document.removeEventListener('selectionchange', neu);
  });
  // neue Datei im Editor: die Schreibmarke steht am Anfang, bis jemand hineinklickt oder springt
  $effect(() => {
    projekt.aktiv;
    stelle = { line: 1, col: 1, start: 0, end: 0, text: '' };
  });
  /** Öffnet die Datei und markiert die Stelle; das Bauteil klappt Gefaltetes auf und rollt das Ziel ins Bild */
  async function springe(pfad, start, ende = start) {
    oeffneDatei(pfad);
    await tick();
    await tick();
    await editor?.select(start, ende);
    stelle = lese() ?? stelle;
  }
  function zeigeTreffer(t, i) {
    aktiverTreffer = i;
    springe(t.pfad, t.start, t.ende);
  }
  function oeffneProblem(pfad, zeile) {
    const d = dateiVon(pfad);
    if (!d) return;
    const a = zeilenAnfang(d.text, zeile);
    const e = d.text.indexOf('\n', a);
    springe(pfad, a, e === -1 ? d.text.length : e);
  }
  function naechstesProblem(richtung) {
    if (!probleme.length) return melde('Keine Probleme im Projekt');
    const marke = lese();
    const liste = probleme.map((p, i) => ({ ...p, i }));
    const hier = liste.findIndex((p) => p.pfad === projekt.aktiv && p.line === marke?.line);
    const n = hier === -1 ? (richtung > 0 ? 0 : liste.length - 1) : (hier + richtung + liste.length) % liste.length;
    oeffneProblem(liste[n].pfad, liste[n].line);
    melde(`${liste[n].pfad}, Zeile ${liste[n].line}: ${liste[n].message}`, liste[n].stufe === 'fehler' ? 'gefahr' : 'normal');
  }
  async function sucheOeffnen(nurDatei = false) {
    const marke = lese();
    if (marke?.text && !marke.text.includes('\n')) abfrage = marke.text;
    umfang = nurDatei ? 'datei' : 'projekt';
    zeigeBereich('suche');
    await tick();
    suchfeld?.focus();
    suchfeld?.select();
  }

  // ---------- Meldungen ----------
  let meldung = $state('');
  let meldungTon = $state(/** @type {'normal' | 'warn' | 'gefahr'} */ ('normal'));
  function melde(text, ton = /** @type {'normal' | 'warn' | 'gefahr'} */ ('normal')) {
    meldung = '';
    queueMicrotask(() => {
      meldung = text;
      meldungTon = ton;
    });
  }

  // ---------- Rückfragen ----------
  let frage = $state(/** @type {null | { title: string, message: string, items: any[], confirmLabel: string, tone: 'primary' | 'danger', aktion: () => void }} */ (null));
  let frageOffen = $state(false);
  function frageNach(f) {
    frage = f;
    frageOffen = true;
  }
  function schliesseReiter(pfad) {
    const d = dateiVon(pfad);
    if (d && ungespeichert(d)) {
      const u = unterschied(d.gespeichert, d.text);
      return frageNach({
        title: 'Ungespeicherte Änderungen',
        message: `${nameVon(pfad)} hat ungespeicherte Änderungen. Ohne Speichern schließen verwirft sie.`,
        items: [{ label: `${u.hinzu} Zeilen neu oder geändert, ${u.weg} entfernt`, path: pfad, icon: 'file-code' }],
        confirmLabel: 'Verwerfen und schließen',
        tone: 'danger',
        aktion: () => {
          verwirf(pfad);
          schliesse(pfad);
          schreibeAdresse();
        },
      });
    }
    schliesse(pfad);
    schreibeAdresse();
  }
  function frageZuruecksetzen(pfad) {
    const d = dateiVon(pfad);
    if (!d) return;
    const u = unterschied(d.basis, d.text);
    frageNach({
      title: 'Auf den letzten Stand zurücksetzen',
      message: `Alle Änderungen an ${nameVon(pfad)} seit dem Stand ${projekt.staende[0]?.kennung ?? ''} gehen verloren, auch ungespeicherte.`,
      items: [{ label: `${u.hinzu} Zeilen neu oder geändert, ${u.weg} entfernt`, path: pfad, icon: 'rotate-left' }],
      confirmLabel: 'Zurücksetzen',
      tone: 'danger',
      aktion: () => {
        zurueckAufStand(pfad);
        melde(`${pfad} steht wieder auf dem letzten Stand`);
      },
    });
  }
  function frageLoeschen(pfad) {
    const d = dateiVon(pfad);
    if (!d) return;
    frageNach({
      title: 'Datei löschen',
      message: `${nameVon(pfad)} wird aus dem Projekt entfernt.`,
      items: [{ label: `${d.text.split('\n').length} Zeilen${ungespeichert(d) ? ', mit ungespeicherten Änderungen' : ''}`, path: `${PROJEKT}/${pfad}`, icon: 'trash-can' }],
      confirmLabel: 'Datei löschen',
      tone: 'danger',
      aktion: () => {
        loescheDatei(pfad);
        schreibeAdresse();
        melde(`${pfad} gelöscht`);
      },
    });
  }
  function frageAlleErsetzen() {
    const jeDatei = treffer.reduce((acc, t) => ((acc[t.pfad] = (acc[t.pfad] ?? 0) + 1), acc), /** @type {Record<string, number>} */ ({}));
    frageNach({
      title: 'Alle ersetzen',
      message: `${treffer.length} Treffer für "${abfrage}" werden durch "${ersatz}" ersetzt. Die Dateien bleiben ungespeichert.`,
      items: Object.entries(jeDatei).map(([pfad, n]) => ({ label: `${n} ${n === 1 ? 'Treffer' : 'Treffer'}`, path: pfad, icon: 'file-code' })),
      confirmLabel: 'Alle ersetzen',
      tone: 'primary',
      aktion: () => {
        const r = ersetzeAlle(abfrage, ersatz, { gross, wort }, umfang === 'datei' ? [projekt.aktiv] : undefined);
        melde(`${r.reduce((s, x) => s + x.anzahl, 0)} Stellen in ${r.length} ${r.length === 1 ? 'Datei' : 'Dateien'} ersetzt`);
      },
    });
  }

  // ---------- Ausführen (Bauen) ----------
  // Ausgabe des letzten Laufs vor dem Öffnen
  let ausgabe = $state(/** @type {{ zeit: string, text: string, ton?: 'normal' | 'gut' | 'warn' | 'gefahr' }[]} */ ([
    { zeit: '09:41:02', text: 'Lauf 09:41:02' },
    { zeit: '09:41:02', text: '$ sh werkzeuge/bauen.sh' },
    { zeit: '09:41:02', text: 'Prüfe 9 Dateien' },
    { zeit: '09:41:03', text: '2 Warnungen, siehe Probleme', ton: 'warn' },
    { zeit: '09:41:03', text: 'Gebaut: 4 Dateien nach ausgabe/' },
    { zeit: '09:41:03', text: 'Fertig in 1,2 s', ton: 'gut' },
  ]));
  let baut = $state(0);
  const uhr = () => new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  function baue() {
    untenOffen = true;
    untenReiter = 'ausgabe';
    baut = Date.now();
  }
  $effect(() => {
    if (!baut) return;
    // nur der Start des Laufs ist Abhängigkeit; Dateien und Ausgabe liest der Lauf, ohne ihnen zu folgen
    return untrack(() => laufe(baut));
  });
  /** @param {number} beginn */
  function laufe(beginn) {
    const gespeicherte = projekt.dateien.map((d) => ({ pfad: d.pfad, text: d.gespeichert }));
    const fehler = gespeicherte.flatMap((d) => pruefe(d.pfad, d.text).filter((p) => p.stufe === 'fehler').map((p) => ({ ...p, pfad: d.pfad })));
    const warn = gespeicherte.flatMap((d) => pruefe(d.pfad, d.text).filter((p) => p.stufe === 'warnung'));
    const offen = projekt.dateien.filter(ungespeichert).length;
    /** @type {{ text: string, ton?: 'normal' | 'gut' | 'warn' | 'gefahr' }[]} */
    const schritte = [{ text: '$ sh werkzeuge/bauen.sh' }];
    if (offen) schritte.push({ text: `Hinweis: ${offen} ${offen === 1 ? 'Datei ist' : 'Dateien sind'} nicht gespeichert; gebaut wird der gespeicherte Stand`, ton: 'warn' });
    schritte.push({ text: `Prüfe ${gespeicherte.length} Dateien` });
    for (const d of gespeicherte) {
      const f = fehler.find((x) => x.pfad === d.pfad);
      schritte.push(f ? { text: `  ✗ ${d.pfad}:${f.line} ${f.message}`, ton: 'gefahr' } : { text: `  ✓ ${d.pfad}` });
    }
    if (fehler.length) schritte.push({ text: `Abgebrochen: ${fehler.length} ${fehler.length === 1 ? 'Fehler' : 'Fehler'}, nichts gebaut`, ton: 'gefahr' });
    else {
      if (warn.length) schritte.push({ text: `${warn.length} ${warn.length === 1 ? 'Warnung' : 'Warnungen'}, siehe Probleme`, ton: 'warn' });
      schritte.push({ text: `Gebaut: ${gespeicherte.filter((d) => d.pfad.startsWith('src/')).length} Dateien nach ausgabe/` });
      schritte.push({ text: 'Fertig in 1,2 s', ton: 'gut' });
    }
    ausgabe = [...ausgabe, { zeit: uhr(), text: `Lauf ${new Date(beginn).toLocaleTimeString('de-DE')}`, ton: 'normal' }].slice(-200);
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0;
    const weiter = () => {
      if (i >= schritte.length) {
        baut = 0;
        melde(fehler.length ? 'Bauen abgebrochen: Fehler in der Ausgabe' : 'Gebaut ohne Fehler', fehler.length ? 'gefahr' : 'normal');
        return false;
      }
      ausgabe = [...ausgabe, { zeit: uhr(), ...schritte[i++] }];
      return true;
    };
    if (ruhig) {
      while (weiter());
      return;
    }
    const takt = setInterval(() => !weiter() && clearInterval(takt), 140);
    return () => clearInterval(takt);
  }

  // ---------- Prüfungen (Tests) ----------
  let prueftSeit = $state(0);
  let zuletzt = $state('');
  const pruefungen = $derived.by(() => {
    const test = dateiVon('tests/messung.test.js')?.text ?? '';
    const quelle = dateiVon('src/messung.js')?.text ?? '';
    return [...test.matchAll(/pruefe\('([^']+)',\s*([A-Za-z]+)\(/g)].map((m) => {
      const da = new RegExp(`export function ${m[2]}\\(`).test(quelle);
      return { name: m[1], ok: zuletzt ? da : null, grund: da ? undefined : `${m[2]} fehlt in src/messung.js`, dauer: ((m[1].length * 7) % 13) + 1 };
    });
  });
  function pruefeAlle() {
    prueftSeit = Date.now();
    seiteOffen = true;
    if (bereich !== 'pruefen') zeigeBereich('pruefen');
  }
  $effect(() => {
    if (!prueftSeit) return;
    const t = setTimeout(() => {
      zuletzt = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
      prueftSeit = 0;
      const fehl = pruefungen.filter((p) => p.ok === false).length;
      melde(fehl ? `${fehl} Prüfungen fehlgeschlagen` : `${pruefungen.length} Prüfungen bestanden`, fehl ? 'gefahr' : 'normal');
    }, 900);
    return () => clearTimeout(t);
  });

  // ---------- Konsole ----------
  let konsole = $state(/** @type {{ text: string, art: 'ein' | 'aus' | 'fehler' }[]} */ ([{ text: 'Konsole des Projekts messwerte. "hilfe" zeigt die Befehle.', art: 'aus' }]));
  function befehlKonsole(text) {
    const [wort, ...rest] = text.split(/\s+/);
    const aus = (t, art = /** @type {'aus' | 'fehler'} */ ('aus')) => konsole.push({ text: t, art });
    konsole.push({ text, art: 'ein' });
    switch (wort) {
      case 'hilfe':
        aus('hilfe · dateien · zeilen <datei> · pruefen · bauen · zeit · leeren');
        break;
      case 'dateien':
        aus(projekt.dateien.map((d) => d.pfad).join('\n'));
        break;
      case 'zeilen': {
        const d = projekt.dateien.find((x) => x.pfad === rest[0] || nameVon(x.pfad) === rest[0]);
        if (d) aus(`${d.text.split('\n').length} Zeilen in ${d.pfad}`);
        else aus(`Datei "${rest[0] ?? ''}" gibt es nicht; "dateien" zeigt alle`, 'fehler');
        break;
      }
      case 'pruefen':
        pruefeAlle();
        aus('Prüfungen laufen, Ergebnis im Bereich Prüfen');
        break;
      case 'bauen':
        baue();
        break;
      case 'zeit':
        aus(new Date().toLocaleString('de-DE'));
        break;
      case 'leeren':
        konsole = [];
        break;
      default:
        aus(`Unbekannter Befehl "${wort}"; "hilfe" zeigt die Befehle`, 'fehler');
    }
  }

  // ---------- Bearbeiten im Editor ----------
  function zeileKommentieren() {
    const d = aktiveDatei;
    const m = lese();
    if (!d || !m) return;
    const zeichen = { js: '//', sh: '#', css: '/*' }[spracheVon(d.pfad)];
    if (!zeichen) return melde('Diese Sprache kennt keine Zeilenkommentare', 'warn');
    const a = zeilenAnfang(d.text, m.line);
    const e = d.text.indexOf('\n', a) === -1 ? d.text.length : d.text.indexOf('\n', a);
    const zeile = d.text.slice(a, e);
    const einzug = zeile.match(/^\s*/)?.[0] ?? '';
    const rumpf = zeile.slice(einzug.length);
    let neu;
    if (zeichen === '/*') neu = rumpf.startsWith('/* ') && rumpf.endsWith(' */') ? einzug + rumpf.slice(3, -3) : `${einzug}/* ${rumpf} */`;
    else neu = rumpf.startsWith(`${zeichen} `) ? einzug + rumpf.slice(zeichen.length + 1) : `${einzug}${zeichen} ${rumpf}`;
    aendere(d.pfad, d.text.slice(0, a) + neu + d.text.slice(e));
    tick().then(() => editor?.select(a + neu.length));
  }
  function zeileDoppeln() {
    const d = aktiveDatei;
    const m = lese();
    if (!d || !m) return;
    const a = zeilenAnfang(d.text, m.line);
    const e = d.text.indexOf('\n', a) === -1 ? d.text.length : d.text.indexOf('\n', a);
    const zeile = d.text.slice(a, e);
    aendere(d.pfad, `${d.text.slice(0, e)}\n${zeile}${d.text.slice(e)}`);
    tick().then(() => editor?.select(e + 1 + (m.start - a)));
  }
  function kopiere(ausschneiden = false) {
    const d = aktiveDatei;
    const m = lese();
    if (!d || !m || m.start === m.end) return melde('Erst Text im Editor markieren', 'warn');
    try {
      navigator.clipboard?.writeText(m.text).catch(() => {});
    } catch {}
    if (ausschneiden) {
      aendere(d.pfad, d.text.slice(0, m.start) + d.text.slice(m.end));
      tick().then(() => editor?.select(m.start));
    }
    melde(`${m.text.length} Zeichen ${ausschneiden ? 'ausgeschnitten' : 'kopiert'}`);
  }
  function feldBefehl(name) {
    if (!editor) return;
    editor.focus();
    // Rückgängig und Wiederholen des Eingabefelds selbst (gleich wie ⌘Z im Editor)
    document.execCommand(name);
  }

  // ---------- Neue Datei, Gehe zu Zeile ----------
  let neuOffen = $state(false);
  let neuPfad = $state('');
  const neuFehler = $derived(
    !neuPfad.trim() ? 'Pfad angeben, etwa src/neu.js' : !/^[\w./-]+$/.test(neuPfad) ? 'Nur Buchstaben, Ziffern, Punkt, Bindestrich und Schrägstrich' : dateiVon(neuPfad.trim()) ? 'Diese Datei gibt es schon' : '',
  );
  function frageNeueDatei(ordner = 'src') {
    neuPfad = `${ordner}/`;
    neuOffen = true;
  }
  function legeAn() {
    if (neuFehler) return;
    const p = neuPfad.trim();
    neueDatei(p);
    projekt.gefaltet[p] = [];
    const ordner = p.split('/').slice(0, -1);
    ordner.forEach((_, i) => {
      const id = `ordner:${ordner.slice(0, i + 1).join('/')}`;
      if (!aufgeklappt.includes(id)) aufgeklappt = [...aufgeklappt, id];
    });
    neuOffen = false;
    schreibeAdresse();
    melde(`${p} angelegt`);
  }
  let zeileOffen = $state(false);
  let zielZeile = $state(1);
  const zeilenZahl = $derived(aktiveDatei ? aktiveDatei.text.split('\n').length : 1);
  function geheZuZeile() {
    if (!aktiveDatei) return;
    zeileOffen = false;
    editor?.gotoLine(zielZeile);
  }

  // ---------- Befehle ----------
  let paletteOffen = $state(false);
  let paletteSuche = $state('');
  let kuerzelOffen = $state(false);
  let fensterZu = $state(/** @type {'' | 'geschlossen' | 'minimiert'} */ (''));
  let maximiert = $state(true);

  function befehl(id) {
    if (id.startsWith('datei:')) return oeffneDatei(id.slice(6));
    if (id.startsWith('bereich:')) return zeigeBereich(id.slice(8));
    switch (id) {
      case 'neu':
        return frageNeueDatei();
      case 'speichern':
        if (aktiveDatei && speichere(aktiveDatei.pfad)) melde(`${aktiveDatei.pfad} gespeichert`);
        else melde('Nichts zu speichern');
        return;
      case 'alle-speichern': {
        const n = speichereAlle();
        return melde(n ? `${n} ${n === 1 ? 'Datei' : 'Dateien'} gespeichert` : 'Nichts zu speichern');
      }
      case 'schliessen':
        return projekt.aktiv && schliesseReiter(projekt.aktiv);
      case 'loeschen':
        return projekt.aktiv && frageLoeschen(projekt.aktiv);
      case 'rueckgaengig':
        return feldBefehl('undo');
      case 'wiederholen':
        return feldBefehl('redo');
      case 'ausschneiden':
        return kopiere(true);
      case 'kopieren':
        return kopiere();
      case 'suchen':
        return sucheOeffnen(true);
      case 'in-dateien':
        return sucheOeffnen(false);
      case 'kommentar':
        return zeileKommentieren();
      case 'doppeln':
        return zeileDoppeln();
      case 'palette':
        paletteSuche = '';
        paletteOffen = true;
        return;
      case 'datei-oeffnen':
        paletteSuche = 'Datei ';
        paletteOffen = true;
        return;
      case 'zeile':
        zielZeile = lese()?.line ?? 1;
        zeileOffen = true;
        return;
      case 'problem-vor':
        return naechstesProblem(1);
      case 'problem-zurueck':
        return naechstesProblem(-1);
      case 'seite':
        seiteOffen = !seiteOffen;
        return;
      case 'unten':
        untenOffen = !untenOffen;
        return;
      case 'bauen':
        return baue();
      case 'pruefen':
        return pruefeAlle();
      case 'hell':
        return setTheme('light');
      case 'dunkel':
        return setTheme('dark');
      case 'system':
        return setTheme('system');
      case 'schrift-gross':
        return stepScale(1);
      case 'schrift-klein':
        return stepScale(-1);
      case 'schrift-normal':
        return stepScale(0);
      case 'kuerzel':
        kuerzelOffen = true;
        return;
    }
  }

  const ohneDatei = 'Keine Datei offen';
  const SPRACHEN = /** @type {Record<string, string>} */ ({ json: 'JSON', js: 'JavaScript', css: 'CSS', sh: 'Shell', text: 'Text' });
  // Kürzel, die auch in Feldern gelten (inFields): Funktionstasten und Steuerung überall, Zeile doppeln nur im Editor
  const EDITOR = '[data-el="atelier/code-editor"]';
  const BEREICH_KUERZEL = /** @type {Record<string, string>} */ ({ dateien: '⇧⌘E', versionen: '⌃⇧G' });
  const menues = $derived([
    {
      label: 'Datei',
      items: [
        { id: 'neu', label: 'Neue Datei …', icon: 'file-circle-plus', shortcut: '⌃N', inFields: true },
        { id: 'datei-oeffnen', label: 'Datei öffnen …', icon: 'folder-open', iconVariant: 'regular', shortcut: '⌘P' },
        { type: 'separator' },
        { id: 'speichern', label: 'Speichern', icon: 'floppy-disk', iconVariant: 'regular', shortcut: '⌘S', disabled: !aktiveDatei || !ungespeichert(aktiveDatei), reason: aktiveDatei ? 'Datei ist gespeichert' : ohneDatei },
        { id: 'alle-speichern', label: 'Alle speichern', shortcut: '⌥⌘S', disabled: !offenZahl, reason: 'Alle Dateien sind gespeichert' },
        { type: 'separator' },
        { id: 'schliessen', label: 'Reiter schließen', shortcut: '⌥⌘W', disabled: !aktiveDatei, reason: ohneDatei },
        { id: 'loeschen', label: 'Datei löschen …', icon: 'trash-can', iconVariant: 'regular', disabled: !aktiveDatei, reason: ohneDatei },
      ],
    },
    {
      label: 'Bearbeiten',
      items: [
        { id: 'rueckgaengig', label: 'Rückgängig', icon: 'rotate-left', shortcut: '⌘Z', disabled: !aktiveDatei, reason: ohneDatei },
        { id: 'wiederholen', label: 'Wiederholen', icon: 'rotate-right', shortcut: '⇧⌘Z', disabled: !aktiveDatei, reason: ohneDatei },
        { type: 'separator' },
        { id: 'ausschneiden', label: 'Ausschneiden', icon: 'scissors', shortcut: '⌘X', disabled: !aktiveDatei, reason: ohneDatei },
        { id: 'kopieren', label: 'Kopieren', icon: 'copy', iconVariant: 'regular', shortcut: '⌘C', disabled: !aktiveDatei, reason: ohneDatei },
        { type: 'separator' },
        { id: 'suchen', label: 'In der Datei suchen', icon: 'magnifying-glass', shortcut: '⌘F', disabled: !aktiveDatei, reason: ohneDatei },
        { id: 'in-dateien', label: 'In allen Dateien suchen', shortcut: '⇧⌘F' },
        { type: 'separator' },
        { id: 'kommentar', label: 'Zeile kommentieren', shortcut: '⌘/', disabled: !aktiveDatei, reason: ohneDatei },
        { id: 'doppeln', label: 'Zeile doppeln', shortcut: '⌥⇧↓', inFields: EDITOR, disabled: !aktiveDatei, reason: ohneDatei },
      ],
    },
    {
      label: 'Ansicht',
      items: [
        { id: 'palette', label: 'Befehlssuche …', icon: 'terminal', shortcut: '⇧⌘P' },
        { type: 'separator' },
        // Suche und Prüfen haben ihre Kürzel bei den Befehlen (⇧⌘F, ⇧F5); hier nur die eigenen der Bereiche
        ...BEREICHE.map((b) => ({ id: `bereich:${b.id}`, label: b.label, icon: b.icon, radio: true, checked: seiteOffen && bereich === b.id, shortcut: BEREICH_KUERZEL[b.id], inFields: BEREICH_KUERZEL[b.id]?.includes('⌃') })),
        { type: 'separator' },
        { id: 'seite', label: 'Seitentafel', shortcut: '⌘B', checked: seiteOffen },
        { id: 'unten', label: 'Untere Tafel', shortcut: '⌘J', checked: untenOffen },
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
      label: 'Gehe zu',
      items: [
        { id: 'datei-oeffnen', label: 'Datei …', shortcut: '⌘P' },
        { id: 'zeile', label: 'Zeile …', shortcut: '⌃G', inFields: true, disabled: !aktiveDatei, reason: ohneDatei },
        { type: 'separator' },
        { id: 'problem-vor', label: 'Nächstes Problem', icon: 'arrow-down', shortcut: 'F8', inFields: true, disabled: !probleme.length, reason: 'Keine Probleme im Projekt' },
        { id: 'problem-zurueck', label: 'Voriges Problem', icon: 'arrow-up', shortcut: '⇧F8', inFields: true, disabled: !probleme.length, reason: 'Keine Probleme im Projekt' },
      ],
    },
    {
      label: 'Ausführen',
      items: [
        { id: 'bauen', label: 'Bauen', icon: 'play', shortcut: 'F5', inFields: true, disabled: !!baut, reason: 'Ein Lauf ist schon unterwegs' },
        { id: 'pruefen', label: 'Alle prüfen', icon: 'flask', shortcut: '⇧F5', inFields: true, disabled: !!prueftSeit, reason: 'Prüfungen laufen schon' },
      ],
    },
    {
      label: 'Hilfe',
      items: [
        { id: 'kuerzel', label: 'Tastenkürzel', icon: 'keyboard', iconVariant: 'regular', shortcut: '⌥⌘K' },
        { id: 'palette', label: 'Befehlssuche', icon: 'terminal', shortcut: '⇧⌘P' },
      ],
    },
  ]);

  const befehle = $derived([
    ...projekt.dateien.map((d) => ({ id: `datei:${d.pfad}`, label: `Datei ${d.pfad}`, group: 'Dateien', icon: 'file-code', keywords: nameVon(d.pfad) })),
    ...menues.flatMap((m) =>
      m.items
        .filter((e) => e.id && !e.id.startsWith('datei-oeffnen'))
        .map((e) => ({ id: e.id, label: e.label.replace(/ …$/, ''), group: m.label, icon: e.icon, shortcut: e.shortcut, disabled: e.disabled, reason: e.reason, keywords: m.label })),
    ),
  ]);

  const editorKontext = $derived([
    { id: 'ausschneiden', label: 'Ausschneiden', icon: 'scissors', shortcut: '⌘X' },
    { id: 'kopieren', label: 'Kopieren', icon: 'copy', iconVariant: 'regular', shortcut: '⌘C' },
    { type: 'separator' },
    { id: 'suchen', label: 'Auswahl in der Datei suchen', icon: 'magnifying-glass', shortcut: '⌘F' },
    { id: 'in-dateien', label: 'Auswahl in allen Dateien suchen', shortcut: '⇧⌘F' },
    { type: 'separator' },
    { id: 'kommentar', label: 'Zeile kommentieren', shortcut: '⌘/' },
    { id: 'doppeln', label: 'Zeile doppeln', shortcut: '⌥⇧↓' },
    { id: 'zeile', label: 'Gehe zu Zeile …', shortcut: '⌃G', inFields: true },
    { type: 'separator' },
    { id: 'palette', label: 'Befehlssuche …', icon: 'terminal', shortcut: '⇧⌘P' },
  ]);

  let baumZiel = $state('');
  const baumKontext = $derived.by(() => {
    const ordner = baumZiel.startsWith('ordner:');
    const pfad = ordner ? baumZiel.slice(7) : baumZiel;
    return [
      ...(ordner || !pfad ? [] : [{ id: 'oeffnen', label: 'Öffnen', icon: 'file-code' }]),
      { id: 'neu-hier', label: ordner ? `Neue Datei in ${pfad} …` : 'Neue Datei …', icon: 'file-circle-plus', shortcut: '⌃N', inFields: true },
      { id: 'pfad', label: 'Pfad kopieren', icon: 'link', disabled: !pfad, reason: 'Kein Eintrag gewählt' },
      { type: 'separator' },
      { id: 'loeschen-hier', label: 'Löschen …', icon: 'trash-can', iconVariant: 'regular', disabled: ordner || !pfad, reason: ordner ? 'Ordner werden mit ihrer letzten Datei entfernt' : 'Kein Eintrag gewählt' },
    ];
  });
  /** Knoten in der Reihenfolge, in der der Baum sie zeigt (aufgeklappte Ordner mit Inhalt) */
  const sichtbareKnoten = $derived.by(() => {
    const out = [];
    const geh = (liste) => {
      for (const n of liste) {
        out.push(n.id);
        if (n.children?.length && aufgeklappt.includes(n.id)) geh(n.children);
      }
    };
    geh(baum);
    return out;
  });
  function vorBaumKontext(e) {
    const zeile = /** @type {HTMLElement} */ (e.target).closest?.('[role="treeitem"]');
    const alle = zeile ? [...(zeile.closest('[role="tree"]')?.querySelectorAll('[role="treeitem"]') ?? [])] : [];
    baumZiel = zeile ? (sichtbareKnoten[alle.indexOf(zeile)] ?? '') : '';
  }
  function baumBefehl(entry) {
    const ordner = baumZiel.startsWith('ordner:');
    const pfad = ordner ? baumZiel.slice(7) : baumZiel;
    if (entry.id === 'oeffnen') oeffneDatei(pfad);
    else if (entry.id === 'neu-hier') frageNeueDatei(ordner ? pfad : pfad.split('/').slice(0, -1).join('/') || 'src');
    else if (entry.id === 'pfad') {
      try {
        navigator.clipboard?.writeText(pfad).catch(() => {});
      } catch {}
      melde(`Pfad ${pfad} kopiert`);
    } else if (entry.id === 'loeschen-hier') frageLoeschen(pfad);
  }

  // ---------- Tastenkürzel: die Menüleiste führt sie aus ----------
  /** @param {string} _menu @param {{ label: string, reason?: string }} entry */
  function gesperrt(_menu, entry) {
    melde(`${entry.label.replace(/ …$/, '')}: ${entry.reason ?? 'gerade nicht möglich'}`, 'warn');
  }
  const kuerzelGruppen = [
    {
      title: 'Dateien',
      items: [
        { label: 'Neue Datei', keys: '⌃N' },
        { label: 'Datei öffnen', keys: '⌘P' },
        { label: 'Speichern', keys: '⌘S' },
        { label: 'Alle speichern', keys: '⌥⌘S' },
        { label: 'Reiter schließen', keys: '⌥⌘W' },
      ],
    },
    {
      title: 'Bearbeiten',
      items: [
        { label: 'In der Datei suchen', keys: '⌘F' },
        { label: 'In allen Dateien suchen', keys: '⇧⌘F' },
        { label: 'Zeile kommentieren', keys: '⌘/' },
        { label: 'Zeile doppeln', keys: ['⌥', '⇧', '↓'] },
        { label: 'Einrücken', keys: 'Tab' },
        { label: 'Editor verlassen', keys: ['Esc', 'Tab'] },
      ],
    },
    {
      title: 'Ansicht und Gehe zu',
      items: [
        { label: 'Befehlssuche', keys: '⇧⌘P' },
        { label: 'Seitentafel', keys: '⌘B' },
        { label: 'Untere Tafel', keys: '⌘J' },
        { label: 'Zeile', keys: '⌃G' },
        { label: 'Nächstes Problem', keys: 'F8' },
        { label: 'Bauen', keys: 'F5' },
        { label: 'Alle prüfen', keys: '⇧F5' },
        { label: 'Schrift größer', keys: ['⌥', '⌘', '+'] },
        { label: 'Schrift kleiner', keys: ['⌥', '⌘', '-'] },
      ],
    },
  ];

  const bereichName = $derived(BEREICHE.find((b) => b.id === bereich)?.label ?? 'Dateien');
  const werkzeuge = BEREICHE.map((b) => ({ id: b.id, tools: [{ id: b.id, label: b.label, icon: b.icon, key: b.key }] }));
</script>

<DemoKit
  title="{design.name} · Code-Editor"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/code/"
  darkClass={design.darkClass}
  {elements}
/>

<main class={['fixed inset-0 flex min-h-0 flex-col bg-at-grund', !maximiert && 'p-at-l12']}>
  {#if fensterZu}
    <div class="grid flex-1 place-items-center">
      <EmptyState icon="code" title={fensterZu === 'geschlossen' ? `${PROJEKT} ist geschlossen` : `${PROJEKT} ist minimiert`} text="Offene Reiter und ungespeicherte Änderungen bleiben erhalten.">
        {#snippet action()}<Button variant="primary" icon="code" onclick={() => (fensterZu = '')}>Wieder öffnen</Button>{/snippet}
      </EmptyState>
    </div>
  {:else}
    <WindowFrame
      title="{PROJEKT} · {projekt.aktiv || 'keine Datei'}{offenZahl ? ` (${offenZahl} ungespeichert)` : ''}"
      app="Code"
      appIcon="code"
      bind:maximized={maximiert}
      onminimize={() => (fensterZu = 'minimiert')}
      onclose={() => (fensterZu = 'geschlossen')}
      class="min-h-0 flex-1"
    >
      <MenuBar menus={menues} shortcuts onselect={(_, entry) => befehl(entry.id)} onblocked={gesperrt}>
        {#snippet end()}
          <Button size="sm" icon="terminal" onclick={() => befehl('palette')} title="Befehlssuche (⇧⌘P)">Befehl suchen</Button>
          <Button variant="primary" icon={baut ? 'spinner' : 'play'} loading={!!baut} loadingLabel="Baut" onclick={baue}>Bauen</Button>
        {/snippet}
      </MenuBar>

      <div class="flex min-h-0 flex-1">
        <ToolPalette groups={werkzeuge} value={seiteOffen ? bereich : ''} grip={false} label="Bereiche" onchange={zeigeBereich} />

        {#if seiteOffen}
          <div id="seitentafel" class="flex min-h-0 flex-none flex-col" style:width="{links}px">
            <Panel title={bereichName} collapsible={false} grow class="min-h-0 flex-1" bodyClass="min-h-0">
              {#snippet children()}
                {#if bereich === 'dateien'}
                  <ContextMenu items={baumKontext} label="Dateien" onopen={vorBaumKontext} onselect={baumBefehl} class="flex min-h-0 flex-1 flex-col">
                    <ScrollArea label="Dateibaum" class="min-h-0 flex-1 border border-at-rand bg-at-feld">
                      <TreeView nodes={baum} label="Dateien von {PROJEKT}" selected={projekt.aktiv} bind:expanded={aufgeklappt} onselect={(id) => !id.startsWith('ordner:') && oeffneDatei(id)} bare />
                    </ScrollArea>
                  </ContextMenu>
                {:else if bereich === 'suche'}
                  <Suche bind:abfrage bind:ersatz bind:gross bind:wort bind:umfang bind:feld={suchfeld} {treffer} {aktiverTreffer} onopen={zeigeTreffer} onreplace={(t) => ersetzeTreffer(t, ersatz)} onreplaceall={frageAlleErsetzen} />
                {:else if bereich === 'versionen'}
                  <Versionen {geaendert} offen={offenZahl} staende={projekt.staende} bind:beschreibung onopen={oeffneDatei} onreset={frageZuruecksetzen} onsave={() => befehl('alle-speichern')} oncommit={() => {
                    const s = sichere(beschreibung.trim());
                    if (s) {
                      beschreibung = '';
                      melde(`Stand ${s.kennung} gesichert: ${s.dateien} ${s.dateien === 1 ? 'Datei' : 'Dateien'}`);
                    }
                  }} />
                {:else}
                  <Pruefen {pruefungen} laeuft={!!prueftSeit} {zuletzt} onrun={pruefeAlle} onopen={() => oeffneDatei('tests/messung.test.js')} />
                {/if}
              {/snippet}
              {#snippet footer()}
                {#if bereich === 'dateien'}
                  <IconButton label="Neue Datei" icon="file-circle-plus" shortcut="⌃N" onclick={() => frageNeueDatei()} />
                  <IconButton label="Alle Ordner zuklappen" icon="angles-up" onclick={() => (aufgeklappt = [])} />
                {:else}
                  <IconButton label="Seitentafel ausblenden" icon="angles-left" shortcut="⌘B" onclick={() => (seiteOffen = false)} />
                {/if}
              {/snippet}
            </Panel>
          </div>
          <Splitter bind:size={links} min={Math.round(11 * rem())} max={Math.round(28 * rem())} vorgabe={Math.round(16.25 * rem())} label="Breite der Seitentafel" controls="seitentafel" />
        {/if}

        <div class="relative flex min-h-0 min-w-0 flex-1 flex-col">
          <DocumentTabs tabs={reiter} value={projekt.aktiv} label="Offene Dateien" onchange={oeffneDatei} onclose={schliesseReiter}>
            {#snippet end()}
              <IconButton label="Datei öffnen" icon="folder-open" iconVariant="regular" shortcut="⌘P" onclick={() => befehl('datei-oeffnen')} />
            {/snippet}
          </DocumentTabs>
          {#if aktiveDatei}
            <ContextMenu items={editorKontext} label="Editor" onselect={(e) => befehl(e.id)} class="flex min-h-0 flex-1 flex-col">
              <div bind:this={editorHuelle} class="flex min-h-0 flex-1 flex-col">
                {#key aktiveDatei.pfad}
                  <CodeEditor
                    bind:value={() => aktiveDatei.text, (v) => aendere(aktiveDatei.pfad, v)}
                    bind:folded={projekt.gefaltet[aktiveDatei.pfad]}
                    lang={spracheVon(aktiveDatei.pfad)}
                    label="Inhalt von {aktiveDatei.pfad}"
                    bind:this={editor}
                    diagnostics={meldungenImEditor}
                    check={false}
                    marks={markenImEditor}
                    footer={false}
                    class="min-h-0 flex-1 border-0"
                  />
                {/key}
              </div>
            </ContextMenu>
          {:else}
            <div class="grid min-h-0 flex-1 place-items-center bg-at-ed-grund">
              <EmptyState icon="file-code" title="Keine Datei offen" text="Im Bereich Dateien eine Datei wählen oder mit ⌘P suchen.">
                {#snippet action()}<Button icon="folder-open" iconVariant="regular" onclick={() => befehl('datei-oeffnen')}>Datei öffnen</Button>{/snippet}
              </EmptyState>
            </div>
          {/if}

          {#if untenOffen}
            <Splitter orientation="horizontal" reverse bind:size={unten} min={Math.round(6 * rem())} max={Math.round(30 * rem())} vorgabe={Math.round(12 * rem())} label="Höhe der unteren Tafel" controls="untere-tafel" />
            <div id="untere-tafel" class="flex min-h-0 flex-none flex-col" style:height="{unten}px">
              <Panel
                tabs={[
                  { id: 'ausgabe', label: 'Ausgabe' },
                  { id: 'probleme', label: 'Probleme', count: probleme.length },
                  { id: 'konsole', label: 'Konsole' },
                ]}
                bind:active={untenReiter}
                collapsible={false}
                grow
                class="min-h-0 flex-1"
                bodyClass="min-h-0 p-0 gap-0"
                menu={[
                  { id: 'leeren', label: 'Ausgabe leeren', icon: 'eraser' },
                  { id: 'zu', label: 'Untere Tafel ausblenden', shortcut: '⌘J' },
                ]}
                onmenu={(e) => (e.id === 'leeren' ? (ausgabe = []) : (untenOffen = false))}
              >
                {#snippet children(id)}
                  {#if id === 'ausgabe'}
                    <Ausgabe zeilen={ausgabe} laeuft={!!baut} />
                  {:else if id === 'probleme'}
                    <Probleme {probleme} onopen={oeffneProblem} />
                  {:else}
                    <Konsole zeilen={konsole} onbefehl={befehlKonsole} />
                  {/if}
                {/snippet}
              </Panel>
            </div>
          {/if}
          <SheetDialog
            bind:open={frageOffen}
            title={frage?.title ?? ''}
            message={frage?.message ?? ''}
            items={frage?.items ?? []}
            confirmLabel={frage?.confirmLabel ?? 'OK'}
            tone={frage?.tone ?? 'primary'}
            onconfirm={() => frage?.aktion()}
          />
        </div>
      </div>

      <StatusBar message={meldung} messageTone={meldungTon} onmessageend={() => (meldung = '')}>
        <StatusItem icon="code-branch" title="Zweig">haupt</StatusItem>
        <StatusItem icon="pen-to-square" title="Gespeicherte Änderungen seit dem letzten Stand"><span class={STATUS_VALUE}>{geaendert.length}</span> geändert</StatusItem>
        <StatusItem icon={fehlerZahl ? 'circle-xmark' : 'circle-check'} tone={fehlerZahl ? 'gefahr' : 'normal'} title="Probleme im Projekt">
          <span class={STATUS_VALUE}>{fehlerZahl}</span> Fehler, <span class={STATUS_VALUE}>{warnZahl}</span> Hinweise
        </StatusItem>
        {#if offenZahl}<StatusItem icon="circle" prio="mittel"><span class={STATUS_VALUE}>{offenZahl}</span> ungespeichert</StatusItem>{/if}
        {#if aktiveDatei}
          <StatusItem title="Zeile der Schreibmarke">Zeile <span class={STATUS_VALUE}>{stelle.line}</span></StatusItem>
          <StatusItem title="Spalte der Schreibmarke">Spalte <span class={STATUS_VALUE}>{stelle.col}</span></StatusItem>
          {#if stelle.end !== stelle.start}<StatusItem prio="mittel" title="Markierte Zeichen"><span class={STATUS_VALUE}>{Math.abs(stelle.end - stelle.start)}</span> markiert</StatusItem>{/if}
        {/if}
        <StatusItem prio="nebensache">Leerzeichen: <span class={STATUS_VALUE}>2</span></StatusItem>
        <StatusItem prio="nebensache">UTF-8</StatusItem>
        <StatusItem prio="nebensache">LF</StatusItem>
        {#if aktiveDatei}<StatusItem prio="mittel" title="Sprache der Datei">{SPRACHEN[spracheVon(aktiveDatei.pfad)] ?? 'Text'}</StatusItem>{/if}
        {#snippet end()}
          {#if baut}<StatusItem icon="spinner" tone="normal">Baut</StatusItem>{/if}
          <StatusItem icon="microchip" title="Läuft im Browser">Im Browser</StatusItem>
        {/snippet}
      </StatusBar>
    </WindowFrame>
  {/if}

  <CommandPalette bind:open={paletteOffen} bind:query={paletteSuche} commands={befehle} onrun={(c) => befehl(c.id)} />
</main>

<Dialog bind:open={kuerzelOffen} title="Tastenkürzel" size="kuerzel">
  <ShortcutList groups={kuerzelGruppen} />
</Dialog>

<Dialog bind:open={neuOffen} title="Neue Datei" size="rueckfrage" onconfirm={legeAn}>
  <FormRow label="Pfad" error={neuFehler} help="Ordner werden bei Bedarf angelegt">
    {#snippet children({ id, describedby })}<TextInput {id} {describedby} bind:value={neuPfad} numeric error={neuFehler} />{/snippet}
  </FormRow>
  {#snippet footer()}
    <Button onclick={() => (neuOffen = false)}>Abbrechen</Button>
    <Button variant="primary" disabled={!!neuFehler} reason={neuFehler} onclick={legeAn}>Anlegen</Button>
  {/snippet}
</Dialog>

<Dialog bind:open={zeileOffen} title="Gehe zu Zeile" size="rueckfrage" onconfirm={geheZuZeile}>
  <FormRow label="Zeile" group>
    {#snippet children()}<NumberField label="Zeile" showLabel={false} bind:value={zielZeile} min={1} max={zeilenZahl} width="b70" /><span class="text-at-status text-at-text-3">von <span class="font-at-zahl">{zeilenZahl}</span></span>{/snippet}
  </FormRow>
  {#snippet footer()}
    <Button onclick={() => (zeileOffen = false)}>Abbrechen</Button>
    <Button variant="primary" onclick={geheZuZeile}>Springen</Button>
  {/snippet}
</Dialog>
