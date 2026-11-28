// Erfundene, neutrale Ablage für die Dateiverwaltung: Orte, Ordner und Dateien mit Größe, Änderungszeit und bei
// Bildern der Kennung aus dem freigegebenen Bildplan (bildFuer). Keine echten Personen, keine Marken.
// Aufbau als verschachtelte Liste, flach gemacht zu Knoten mit Eltern (eine Wahrheit: KNOTEN).
import { bildFuer } from '@designkatalog/demo-content';

/** Heute in der Demo (Zeiten sind relativ dazu formatiert) */
export const HEUTE = '2026-11-28';

const MB = 1024 * 1024;
const KB = 1024;

/**
 * @typedef {{ id: string, name: string, eltern: string | null, ordner: boolean, groesse: number, geaendert: string,
 *   bild?: string, icon?: string, masse?: string, dauer?: string, ort?: boolean }} Knoten
 */

/** Datei mit Größe in Bytes und Änderungszeit 'JJJJ-MM-TT SS:MM'; Bilder mit Kennung aus dem Bildplan */
const datei = (name, groesse, geaendert, extra = {}) => ({ name, groesse, geaendert, ...extra });
const bilddatei = (name, kennung, groesse, geaendert) => {
  const b = bildFuer(kennung);
  return datei(name, groesse, geaendert, { bild: kennung, masse: b ? `${b.breite} x ${b.hoehe}` : undefined });
};
const ordner = (name, geaendert, kinder, extra = {}) => ({ name, geaendert, kinder, ...extra });

const BAUM = [
  ordner('Persönlich', '2026-11-28 09:12', [
    ordner('Schreibtisch', '2026-11-28 09:12', [
      datei('Einkaufsliste.txt', 1.2 * KB, '2026-11-28 08:40'),
      datei('Titelbild Entwurf.atl', 18.4 * MB, '2026-11-27 17:05'),
      datei('Zugverbindung.pdf', 212 * KB, '2026-11-26 19:31'),
    ]),
    ordner('Dokumente', '2026-11-27 16:20', [
      ordner('Projekte', '2026-11-27 16:20', [
        datei('Handbuch Werkbank.pdf', 3.4 * MB, '2026-11-27 16:20'),
        datei('Zeitplan Winter.ods', 48 * KB, '2026-11-25 10:02'),
        datei('Notizen Besprechung.md', 6.1 * KB, '2026-11-24 15:44'),
        datei('Vortrag Herbst.odp', 7.8 * MB, '2026-11-12 11:30'),
      ]),
      ordner('Rechnungen', '2026-11-03 09:15', [
        datei('Strom 2026-10.pdf', 96 * KB, '2026-11-03 09:15'),
        datei('Wasser 2026-Q3.pdf', 88 * KB, '2026-10-06 12:48'),
        datei('Werkstatt Fahrrad.pdf', 142 * KB, '2026-09-18 17:22'),
      ]),
      datei('Haushalt 2026.ods', 64 * KB, '2026-11-27 21:04'),
      datei('Lebenslauf.odt', 38 * KB, '2026-10-30 14:10'),
      datei('Mietvertrag.pdf', 1.9 * MB, '2026-02-01 10:00'),
      datei('Ideen.md', 3.2 * KB, '2026-11-22 22:16'),
      datei('Kontakte Sicherung.zip', 420 * KB, '2026-11-01 08:00'),
    ]),
    ordner('Bilder', '2026-11-27 18:40', [
      ordner('Reise Herbst 2026', '2026-11-27 18:40', [
        bilddatei('Eissee am Morgen.jpg', 'n1', 4.6 * MB, '2026-10-14 07:42'),
        bilddatei('Brücke im Herbstlaub.jpg', 'n2', 4.1 * MB, '2026-10-14 11:05'),
        bilddatei('Wiesen im Nebel.jpg', 'n5', 3.8 * MB, '2026-10-15 06:58'),
        bilddatei('Weite im Winter.jpg', 'n7', 3.9 * MB, '2026-10-15 16:20'),
        bilddatei('Markt mit Orangen.jpg', 'n8', 4.4 * MB, '2026-10-16 10:12'),
        bilddatei('Waldweg im Schnee.jpg', 'v8', 4.0 * MB, '2026-10-16 15:47'),
        bilddatei('Klares Wasser.jpg', 'v11', 3.6 * MB, '2026-10-17 12:30'),
        bilddatei('Küste mit Terrasse.jpg', 'm2', 4.3 * MB, '2026-10-17 18:05'),
        bilddatei('Altstadt Tor.jpg', 's4-1', 4.2 * MB, '2026-10-18 09:26'),
        bilddatei('Fenster mit Feuer.jpg', 's4-2', 3.7 * MB, '2026-10-18 20:14'),
        bilddatei('Laternen im Park.jpg', 's4-3', 3.5 * MB, '2026-10-18 21:02'),
        bilddatei('Herbstwald.jpg', 'pl3', 4.1 * MB, '2026-10-19 14:38'),
      ]),
      ordner('Titelbilder', '2026-11-20 13:12', [
        bilddatei('Ruhiger Raum.webp', 'b1', 820 * KB, '2026-11-20 13:12'),
        bilddatei('Stadt von oben.webp', 'b2', 760 * KB, '2026-11-19 10:44'),
        bilddatei('Bibliothek.webp', 'b3', 910 * KB, '2026-11-18 16:01'),
        bilddatei('Schmiede.webp', 'b4', 880 * KB, '2026-11-17 09:37'),
      ]),
      ordner('Bildschirmfotos', '2026-11-26 14:02', [
        bilddatei('Entwurf Startseite.png', 'b5', 1.4 * MB, '2026-11-26 14:02'),
        bilddatei('Entwurf Abend.png', 'b6', 1.2 * MB, '2026-11-25 19:48'),
      ]),
    ]),
    ordner('Musik', '2026-11-12 20:30', [
      ordner('Aufnahmen', '2026-11-12 20:30', [
        datei('Probe 2026-11-12.wav', 86 * MB, '2026-11-12 20:30', { dauer: '8:12' }),
        datei('Klavier Skizze.flac', 31 * MB, '2026-11-05 22:10', { dauer: '4:48' }),
      ]),
      datei('Hörspiel Folge 3.mp3', 42 * MB, '2026-10-28 18:00', { dauer: '43:05' }),
      datei('Regen am Fenster.ogg', 6.4 * MB, '2026-09-30 07:15', { dauer: '6:40' }),
    ]),
    ordner('Videos', '2026-11-12 11:42', [
      datei('Vortrag Herbst.mp4', 640 * MB, '2026-11-12 11:42', { dauer: '38:20' }),
      datei('Zeitraffer Wolken.mov', 212 * MB, '2026-10-15 17:30', { dauer: '1:24' }),
    ]),
    ordner('Downloads', '2026-11-27 20:18', [
      datei('Schriftmuster.zip', 12.6 * MB, '2026-11-27 20:18'),
      datei('Fahrplan Winter.pdf', 2.2 * MB, '2026-11-26 08:05'),
      datei('Anleitung Drucker.pdf', 5.8 * MB, '2026-11-21 13:40'),
      datei('farben.json', 4.4 * KB, '2026-11-20 10:27'),
      datei('Messwerte Oktober.csv', 260 * KB, '2026-11-02 09:55'),
      datei('einrichtung.sh', 2.1 * KB, '2026-10-29 21:33'),
    ]),
  ], { icon: 'house', ort: true }),
  ordner('Netzablage', '2026-11-27 23:00', [
    ordner('Fotos', '2026-10-20 08:10', [
      bilddatei('Eissee am Morgen.jpg', 'n1', 4.6 * MB, '2026-10-20 08:10'),
      bilddatei('Brücke im Herbstlaub.jpg', 'n2', 4.1 * MB, '2026-10-20 08:10'),
      bilddatei('Stadttheater.jpg', 'n4', 3.9 * MB, '2026-09-02 19:40'),
    ]),
    ordner('Sicherungen', '2026-11-27 23:00', [
      datei('Sicherung 2026-11-27.tar', 1.8 * 1024 * MB, '2026-11-27 23:00'),
      datei('Sicherung 2026-11-20.tar', 1.7 * 1024 * MB, '2026-11-20 23:00'),
    ]),
    ordner('Gemeinsam', '2026-11-24 12:00', [
      datei('Vereinsfest Ablauf.odt', 52 * KB, '2026-11-24 12:00'),
      datei('Helferliste.ods', 22 * KB, '2026-11-23 18:45'),
    ]),
  ], { icon: 'server', ort: true }),
  ordner('Speicherkarte', '2026-10-19 14:38', [
    ordner('Aufnahmen', '2026-10-19 14:38', [
      bilddatei('Aufnahme 0412.jpg', 'v1', 5.1 * MB, '2026-10-19 14:38'),
      bilddatei('Aufnahme 0413.jpg', 'v12', 5.0 * MB, '2026-10-19 14:40'),
    ]),
  ], { icon: 'sd-card', ort: true }),
  ordner('Papierkorb', '2026-11-26 10:00', [
    datei('Alter Entwurf.atl', 9.6 * MB, '2026-11-26 10:00'),
  ], { icon: 'trash-can', ort: true }),
];

/** Kennung aus dem Pfad: ASCII, Kleinbuchstaben, Bindestriche (für ?id=) */
const kennung = (pfad) =>
  pfad
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** @returns {Knoten[]} */
function flach() {
  /** @type {Knoten[]} */
  const out = [];
  const lauf = (liste, eltern, pfad) => {
    for (const e of liste) {
      const id = kennung(`${pfad}/${e.name}`) || 'wurzel';
      const istOrdner = Array.isArray(e.kinder);
      const { kinder, ...rest } = e;
      out.push({ ...rest, id, eltern, ordner: istOrdner, groesse: istOrdner ? 0 : Math.round(e.groesse) });
      if (istOrdner) lauf(kinder, id, `${pfad}/${e.name}`);
    }
  };
  lauf(BAUM, null, '');
  return out;
}

export const KNOTEN = flach();

/** Ordner der Startansicht und weitere offene Reiter */
export const START_ORDNER = 'persoenlich-bilder-reise-herbst-2026';
export const START_REITER = [START_ORDNER, 'persoenlich-dokumente', 'persoenlich-downloads'];
/** Drei gewählte Bilder in der Startansicht */
export const START_WAHL = [
  'persoenlich-bilder-reise-herbst-2026-eissee-am-morgen-jpg',
  'persoenlich-bilder-reise-herbst-2026-wiesen-im-nebel-jpg',
  'persoenlich-bilder-reise-herbst-2026-markt-mit-orangen-jpg',
];

/** Ziele für "Kopieren nach" */
export const KOPIERZIELE = ['netzablage-fotos', 'netzablage-gemeinsam', 'speicherkarte-aufnahmen'];

/** Speicher je Ort in Bytes (Größe des Datenträgers) */
export const DATENTRAEGER = {
  persoenlich: { name: 'Interner Speicher', gesamt: 1024 * 1024 * MB, belegt: 612 * 1024 * MB },
  netzablage: { name: 'Netzablage', gesamt: 4 * 1024 * 1024 * MB, belegt: 2.6 * 1024 * 1024 * MB },
  speicherkarte: { name: 'Speicherkarte', gesamt: 128 * 1024 * MB, belegt: 41 * 1024 * MB },
  papierkorb: { name: 'Interner Speicher', gesamt: 1024 * 1024 * MB, belegt: 612 * 1024 * MB },
};

/** Größe deutsch mit passender Einheit: 4,6 MB, 820 KB, 1,8 GB */
export function groesseText(bytes) {
  const einheiten = ['Byte', 'KB', 'MB', 'GB', 'TB'];
  let wert = bytes;
  let i = 0;
  while (wert >= 1024 && i < einheiten.length - 1) {
    wert /= 1024;
    i++;
  }
  const stellen = i === 0 || wert >= 100 ? 0 : 1;
  return `${wert.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen })} ${einheiten[i]}`;
}

/** Änderungszeit kurz: heute 09:12, gestern 17:05, sonst 14.10.2026 */
export function zeitText(geaendert) {
  const [tag, uhr] = geaendert.split(' ');
  if (tag === HEUTE) return `Heute ${uhr}`;
  const gestern = new Date(`${HEUTE}T12:00:00`);
  gestern.setDate(gestern.getDate() - 1);
  if (tag === gestern.toISOString().slice(0, 10)) return `Gestern ${uhr}`;
  return tag.split('-').reverse().join('.');
}

/** Änderungszeit lang: 14.10.2026, 07:42 */
export const zeitLang = (geaendert) => {
  const [tag, uhr] = geaendert.split(' ');
  return `${tag.split('-').reverse().join('.')}, ${uhr}`;
};

/** Jetzt als Änderungszeit der Demo */
export function jetzt() {
  const d = new Date();
  return `${HEUTE} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
