// Erfundene, neutrale Beispieldaten der Tabellenkalkulation: drei Blätter mit Eingaben wie getippt
// (Zahlen deutsch, Formeln mit "=") und Zahlformaten je Zelle. Keine echten Personen, keine Marken, keine Angebote.

/** Zeilen als Liste: je Zeile die Eingaben ab Spalte A */
function zellen(zeilen) {
  const out = {};
  zeilen.forEach((zeile, r) => zeile.forEach((v, c) => v !== '' && (out[`${String.fromCharCode(65 + c)}${r + 1}`] = v)));
  return out;
}

/** Format für alle Zellen einer Spanne ("B2:F11") */
function formatFuer(spannen) {
  const out = {};
  for (const [spanne, format] of spannen) {
    const [a, b = a] = spanne.split(':');
    const c0 = a.charCodeAt(0) - 65;
    const c1 = b.charCodeAt(0) - 65;
    const r0 = Number(a.slice(1));
    const r1 = Number(b.slice(1));
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) out[`${String.fromCharCode(65 + c)}${r}`] = format;
  }
  return out;
}

const posten = ['Miete', 'Strom', 'Wasser', 'Heizung', 'Lebensmittel', 'Fahrtkosten', 'Versicherungen', 'Freizeit'];
const okt = ['850', '64,20', '31,50', '72', '412,80', '96,40', '58,90', '120'];
const nov = ['850', '71,80', '30,10', '118', '398,25', '88', '58,90', '95,50'];
const dez = ['850', '79,40', '32,70', '164', '486,60', '104,20', '58,90', '210'];

const ausgaben = [
  ['Posten', 'Oktober', 'November', 'Dezember', 'Summe', 'Mittel', 'Anteil'],
  ...posten.map((p, i) => [p, okt[i], nov[i], dez[i], `=SUMME(B${i + 2}:D${i + 2})`, `=MITTELWERT(B${i + 2}:D${i + 2})`, `=E${i + 2}/E$11`]),
  ['', '', '', '', '', '', ''],
  ['Gesamt', '=SUMME(B2:B9)', '=SUMME(C2:C9)', '=SUMME(D2:D9)', '=SUMME(E2:E9)', '=MITTELWERT(B11:D11)', '=SUMME(G2:G9)'],
  ['Höchster Posten', '=MAX(B2:B9)', '=MAX(C2:C9)', '=MAX(D2:D9)', '=MAX(E2:E9)'],
];

// Messreihe einer Wetterstation, alle drei Stunden
const stunden = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];
const temp = [3.2, 2.6, 2.1, 4.8, 7.9, 8.6, 6.1, 4.4, 3.8, 3.1, 2.9, 5.6, 9.2, 10.1, 7.4, 5.2];
const feuchte = [88, 91, 93, 84, 71, 66, 74, 82, 86, 89, 90, 80, 64, 59, 70, 79];
const druck = [1012.4, 1012.1, 1011.8, 1012.6, 1013.2, 1013.5, 1013.9, 1014.2, 1014.6, 1014.8, 1015.1, 1015.6, 1015.9, 1016.0, 1016.3, 1016.5];
const de = (n) => String(n).replace('.', ',');
const messwerte = [
  ['Zeit', 'Tag', 'Temperatur', 'Feuchte', 'Luftdruck'],
  ...temp.map((t, i) => [stunden[i % 8], i < 8 ? '14.11.' : '15.11.', de(t), `${feuchte[i]} %`, de(druck[i])]),
  [''],
  ['Mittel', '', '=MITTELWERT(C2:C17)', '=MITTELWERT(D2:D17)', '=MITTELWERT(E2:E17)'],
  ['Minimum', '', '=MIN(C2:C17)', '=MIN(D2:D17)', '=MIN(E2:E17)'],
  ['Maximum', '', '=MAX(C2:C17)', '=MAX(D2:D17)', '=MAX(E2:E17)'],
  ['Spanne', '', '=C21-C20', '=D21-D20', '=E21-E20'],
];

const teile = [
  ['Schraube M4 x 16', 'Kleinteile', '1240', '500', '0,04'],
  ['Mutter M4', 'Kleinteile', '980', '500', '0,02'],
  ['Unterlegscheibe 4,3', 'Kleinteile', '310', '400', '0,01'],
  ['Winkel 40 x 40', 'Beschläge', '86', '50', '0,65'],
  ['Scharnier 60 mm', 'Beschläge', '42', '40', '1,90'],
  ['Kabelbinder 200 mm', 'Elektro', '1500', '300', '0,03'],
  ['Klemme dreifach', 'Elektro', '64', '80', '0,48'],
  ['Dübel 6 mm', 'Befestigung', '720', '250', '0,05'],
  ['Holzleim 250 g', 'Verbrauch', '12', '10', '3,40'],
  ['Schleifpapier K120', 'Verbrauch', '35', '40', '0,55'],
];
const lager = [
  ['Teil', 'Gruppe', 'Bestand', 'Mindestens', 'Stückpreis', 'Wert', 'Fehlmenge'],
  ...teile.map((t, i) => [...t, `=C${i + 2}*E${i + 2}`, `=MAX(D${i + 2}-C${i + 2};0)`]),
  [''],
  ['Summe', '', '=SUMME(C2:C11)', '=SUMME(D2:D11)', '', '=SUMME(F2:F11)', '=SUMME(G2:G11)'],
  ['Mittlerer Wert je Teil', '', '', '', '', '=MITTELWERT(F2:F11)'],
];

export const BLAETTER = [
  {
    id: 'ausgaben',
    name: 'Ausgaben',
    breiten: { A: 150, G: 80 },
    zellen: zellen(ausgaben),
    format: formatFuer([
      ['B2:F12', { art: 'waehrung', dez: 2 }],
      ['G2:G11', { art: 'prozent', dez: 1 }],
    ]),
    diagramm: { kategorien: 'A1:A9', reihen: 'B1:D9', art: 'saeulen' },
  },
  {
    id: 'messwerte',
    name: 'Messwerte',
    breiten: { A: 70, B: 70 },
    zellen: zellen(messwerte),
    format: formatFuer([
      ['C2:C22', { art: 'zahl', dez: 1 }],
      ['D2:D22', { art: 'prozent', dez: 0 }],
      ['E2:E22', { art: 'zahl', dez: 1 }],
    ]),
    diagramm: { kategorien: 'A1:A17', reihen: 'C1:C17', art: 'linien' },
  },
  {
    id: 'lager',
    name: 'Lager',
    breiten: { A: 170, B: 100 },
    zellen: zellen(lager),
    format: formatFuer([
      ['E2:F14', { art: 'waehrung', dez: 2 }],
      ['C2:D13', { art: 'zahl', dez: 0 }],
    ]),
    diagramm: { kategorien: 'A1:A11', reihen: 'C1:D11', art: 'saeulen' },
  },
];

/** Größe des Rasters: Spalten A bis P, 40 Zeilen */
export const SPALTEN = 16;
export const ZEILEN = 40;
