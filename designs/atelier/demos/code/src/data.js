// Erfundenes, neutrales Beispielprojekt des Code-Editors: eine kleine Anzeige für Messwerte einer Wetterstation.
// basis ist der zuletzt gesicherte Stand (Versionen), gespeichert der Stand auf der Platte; offen sind ungespeicherte
// Änderungen. Keine echten Personen, keine Marken, keine Angebote.

export const PROJEKT = 'messwerte';

const mainJs = `// Einstieg: Messwerte laden und anzeigen
import { ladeMesswerte, mittelwert } from './messung.js';
import { zeichneTabelle, zeichneKopf } from './anzeige.js';

const station = 'nord';
const ziel = document.querySelector('#messwerte');

async function start() {
  const werte = await ladeMesswerte(station);
  zeichneKopf(ziel, station, werte.length);
  zeichneTabelle(ziel, werte);
  const mittel = mittelwert(werte.map((w) => w.temperatur));
  console.log('Mittel', mittel);
}

start();
`;

const messungJs = `// Messwerte laden, prüfen und zusammenfassen
const ADRESSE = '/daten/stationen.json';

export async function ladeMesswerte(station) {
  const antwort = await fetch(ADRESSE);
  if (!antwort.ok) throw new Error('Messwerte nicht erreichbar');
  const daten = await antwort.json();
  return daten.stationen[station] ?? [];
}

export function mittelwert(liste) {
  if (!liste.length) return 0;
  var summe = 0;
  for (const wert of liste) summe += wert;
  return summe / liste.length;
}

export function spanne(liste) {
  return Math.max(...liste) - Math.min(...liste);
}

// Offen: Ausreißer über drei Abweichungen markieren
export function istGueltig(wert) {
  return typeof wert === 'number' && wert > -60 && wert < 60;
}
`;

const anzeigeJsBasis = `// Tabelle und Kopf der Anzeige
export function zeichneKopf(ziel, station, anzahl) {
  const kopf = document.createElement('h1');
  kopf.textContent = 'Station ' + station + ' (' + anzahl + ' Werte)';
  ziel.append(kopf);
}

export function zeichneTabelle(ziel, werte) {
  const tabelle = document.createElement('table');
  for (const wert of werte) {
    const zeile = tabelle.insertRow();
    zeile.insertCell().textContent = wert.zeit;
    zeile.insertCell().textContent = wert.temperatur.toFixed(1);
  }
  ziel.append(tabelle);
}
`;

const anzeigeJs = `// Tabelle und Kopf der Anzeige
export function zeichneKopf(ziel, station, anzahl) {
  const kopf = document.createElement('h1');
  kopf.textContent = \`Station \${station} (\${anzahl} Werte)\`;
  ziel.append(kopf);
}

export function zeichneTabelle(ziel, werte) {
  const tabelle = document.createElement('table');
  tabelle.className = 'werte';
  for (const wert of werte) {
    const zeile = tabelle.insertRow();
    zeile.insertCell().textContent = wert.zeit;
    zeile.insertCell().textContent = wert.temperatur.toFixed(1);
    zeile.insertCell().textContent = wert.feuchte + ' %';
  }
  ziel.append(tabelle);
}
`;

const stilCss = `/* Anzeige der Messwerte */
:root {
  --grund: #f4f4f6;
  --text: #1f1f22;
  --linie: #c9c9cd;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: var(--grund);
  color: var(--text);
}

.werte {
  border-collapse: collapse;
  min-width: 320px;
}

.werte td {
  padding: 4px 12px;
  border-bottom: 1px solid var(--linie);
}
`;

const stilCssGespeichert = stilCss;
const stilCssOffen = stilCss.replace('  padding: 4px 12px;', '  padding: 6px 12px;\n  text-align: right;');

const stationenJson = `{
  "stand": "2026-11-15T21:00",
  "einheit": { "temperatur": "°C", "feuchte": "%" },
  "stationen": {
    "nord": [
      { "zeit": "00:00", "temperatur": 3.2, "feuchte": 88 },
      { "zeit": "03:00", "temperatur": 2.6, "feuchte": 91 },
      { "zeit": "06:00", "temperatur": 2.1, "feuchte": 93 },
      { "zeit": "09:00", "temperatur": 4.8, "feuchte": 84 },
      { "zeit": "12:00", "temperatur": 7.9, "feuchte": 71 }
    ],
    "sued": [
      { "zeit": "00:00", "temperatur": 5.4, "feuchte": 79 },
      { "zeit": "12:00", "temperatur": 11.2, "feuchte": 58 }
    ]
  }
}
`;

const paketJson = `{
  "name": "messwerte",
  "version": "0.3.1",
  "private": true,
  "type": "module",
  "scripts": {
    "bauen": "sh werkzeuge/bauen.sh",
    "pruefen": "node tests/messung.test.js"
  }
}
`;

const bauenSh = `#!/bin/sh
# Baut die Anzeige in den Ordner ausgabe
set -e
rm -rf ausgabe
mkdir -p ausgabe
cp -r src daten ausgabe/
echo "Gebaut: $(ls ausgabe/src | wc -l) Dateien"
`;

const testJs = `// Kleine Prüfungen ohne Hilfsbibliothek
import { mittelwert, spanne, istGueltig } from '../src/messung.js';

const pruefe = (name, ist, soll) => {
  if (ist !== soll) throw new Error(name + ': ' + ist + ' statt ' + soll);
};

pruefe('Mittel', mittelwert([2, 4, 6]), 4);
pruefe('Mittel leer', mittelwert([]), 0);
pruefe('Spanne', spanne([3, 9, 5]), 6);
pruefe('Gültig', istGueltig(21.5), true);
pruefe('Ungültig', istGueltig(99), false);
`;

const liesMich = `messwerte
=========

Kleine Anzeige für die Messwerte einer Wetterstation.

Bauen:    sh werkzeuge/bauen.sh
Prüfen:   node tests/messung.test.js

Die Daten liegen in daten/stationen.json, je Station eine Liste
mit Zeit, Temperatur und Feuchte.
`;

/** Dateien des Projekts: Pfad, Inhalt im letzten gesicherten Stand, gespeichert, offen (ungespeichert) */
export const DATEIEN = [
  { pfad: 'src/main.js', basis: mainJs },
  { pfad: 'src/messung.js', basis: messungJs },
  { pfad: 'src/anzeige.js', basis: anzeigeJsBasis, gespeichert: anzeigeJs },
  { pfad: 'src/stil.css', basis: stilCss, gespeichert: stilCssGespeichert, offen: stilCssOffen },
  { pfad: 'daten/stationen.json', basis: stationenJson },
  { pfad: 'tests/messung.test.js', basis: testJs },
  { pfad: 'werkzeuge/bauen.sh', basis: bauenSh },
  { pfad: 'package.json', basis: paketJson },
  { pfad: 'README.md', basis: liesMich },
];

/** Zuletzt offene Reiter und die Startdatei */
export const START_REITER = ['src/main.js', 'src/messung.js', 'src/stil.css'];
export const START_DATEI = 'src/main.js';

/** Verlauf der gesicherten Stände (neueste zuerst) */
export const STAENDE = [
  { kennung: '4f2a91c', text: 'Feuchte in der Tabelle vorbereiten', zeit: '15.11.2026 18:42', dateien: 2 },
  { kennung: 'b81e03d', text: 'Messwerte je Station laden', zeit: '14.11.2026 21:10', dateien: 3 },
  { kennung: '27c5e6a', text: 'Prüfungen für Mittel und Spanne', zeit: '14.11.2026 16:05', dateien: 1 },
  { kennung: '90d1f4b', text: 'Erster Stand der Anzeige', zeit: '13.11.2026 09:30', dateien: 6 },
];

/** Sprache des Editors nach Endung */
export function spracheVon(pfad) {
  const e = pfad.slice(pfad.lastIndexOf('.') + 1);
  return { js: 'js', json: 'json', css: 'css', sh: 'sh' }[e] ?? 'text';
}
