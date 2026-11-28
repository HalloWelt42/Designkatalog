// Erfundene, neutrale Post für die Mail-Demo: zwei Konten mit Postfächern und Nachrichten. Absender sind erfundene
// Personen (demo-content) und erfundene Stellen ohne Marken; keine Werbung, keine echten Adressen (beispiel.de).
// Anhänge mit Bild tragen die Kennung aus dem freigegebenen Bildplan.
import { people } from '@designkatalog/demo-content';

/** Heute in der Demo */
export const HEUTE = '2026-11-28';
const KB = 1024;
const MB = 1024 * KB;

/** @typedef {{ name: string, adresse: string }} Kontakt */
/** @typedef {{ id: string, name: string, groesse: number, bild?: string }} Anhang */
/**
 * @typedef {{ id: string, ordner: string, von: Kontakt, an: Kontakt[], kopie: Kontakt[], betreff: string, text: string,
 *   zeit: string, gelesen: boolean, markiert: boolean, anhaenge: Anhang[] }} Nachricht
 * @typedef {{ id: string, name: string, konto: string | null, art: string, icon: string, iconVariant?: 'solid' | 'regular' }} Postfach
 * @typedef {{ id: string, name: string, adresse: string, inhaber: string, icon: string, zustand: 'gut' | 'warn' }} Konto
 */

const person = (id) => {
  const p = people.find((x) => x.id === id);
  return { name: p?.name ?? id, adresse: `${p?.handle ?? id}@beispiel.de` };
};
const stelle = (name, adresse) => ({ name, adresse });

export const ICH = { name: 'Lena Brandt', adresse: 'lena.brandt@beispiel.de' };
export const KONTEN = /** @type {Konto[]} */ ([
  { id: 'privat', name: 'Privat', adresse: ICH.adresse, inhaber: ICH.name, icon: 'user', zustand: 'gut' },
  { id: 'verein', name: 'Verein', adresse: 'kasse@ruderverein.beispiel.de', inhaber: 'Kasse Ruderverein', icon: 'people-group', zustand: 'gut' },
]);

/** Postfächer: zwei sammelnde oben, dann je Konto die festen Postfächer und eigene Ordner */
export const POSTFAECHER = /** @type {Postfach[]} */ ([
  { id: 'alle', name: 'Alle Eingänge', konto: null, art: 'alle', icon: 'inbox' },
  { id: 'markiert', name: 'Markiert', konto: null, art: 'markiert', icon: 'flag' },
  { id: 'privat-eingang', name: 'Eingang', konto: 'privat', art: 'eingang', icon: 'inbox' },
  { id: 'privat-entwuerfe', name: 'Entwürfe', konto: 'privat', art: 'entwuerfe', icon: 'file-pen' },
  { id: 'privat-gesendet', name: 'Gesendet', konto: 'privat', art: 'gesendet', icon: 'paper-plane', iconVariant: 'regular' },
  { id: 'privat-archiv', name: 'Archiv', konto: 'privat', art: 'archiv', icon: 'box-archive' },
  { id: 'privat-reisen', name: 'Reisen', konto: 'privat', art: 'ordner', icon: 'folder', iconVariant: 'regular' },
  { id: 'privat-rechnungen', name: 'Rechnungen', konto: 'privat', art: 'ordner', icon: 'folder', iconVariant: 'regular' },
  { id: 'privat-unerwuenscht', name: 'Unerwünscht', konto: 'privat', art: 'unerwuenscht', icon: 'ban' },
  { id: 'privat-papierkorb', name: 'Papierkorb', konto: 'privat', art: 'papierkorb', icon: 'trash-can', iconVariant: 'regular' },
  { id: 'verein-eingang', name: 'Eingang', konto: 'verein', art: 'eingang', icon: 'inbox' },
  { id: 'verein-gesendet', name: 'Gesendet', konto: 'verein', art: 'gesendet', icon: 'paper-plane', iconVariant: 'regular' },
  { id: 'verein-archiv', name: 'Archiv', konto: 'verein', art: 'archiv', icon: 'box-archive' },
  { id: 'verein-papierkorb', name: 'Papierkorb', konto: 'verein', art: 'papierkorb', icon: 'trash-can', iconVariant: 'regular' },
]);

/** Postfach der Startansicht und gewählte Nachricht */
export const START_POSTFACH = 'privat-eingang';
export const START_NACHRICHT = 'm3';

let n = 0;
/** @returns {Nachricht} */
const post = (ordner, von, betreff, zeit, text, extra = {}) => ({
  id: `m${++n}`,
  ordner,
  von,
  an: [ICH],
  kopie: [],
  betreff,
  text,
  zeit,
  gelesen: true,
  markiert: false,
  anhaenge: [],
  ...extra,
});
const anhang = (name, groesse, bild) => ({ id: `a-${name}`, name, groesse, bild });

export const NACHRICHTEN = /** @type {Nachricht[]} */ ([
  post('privat-eingang', person('p2'), 'Termin für die Werkstattführung', '2026-11-28 10:42',
    'Hallo Lena,\n\nfür die Führung durch die Werkstatt am Hafen passen uns der 9. oder der 11. Dezember, jeweils ab 15 Uhr. Wir wären zu viert und bringen die Kinder mit.\n\nSag mir einfach, welcher Tag dir lieber ist, dann melde ich uns an.\n\nViele Grüße\nJonas', { gelesen: false }),
  post('privat-eingang', person('p1'), 'Entwurf für den Jahresrückblick', '2026-11-28 09:15',
    'Liebe Lena,\n\nanbei der erste Entwurf für den Jahresrückblick. Die Kapitel zu Frühjahr und Sommer stehen, Herbst und Winter fehlen noch. Kannst du bis Mittwoch drüberlesen und vor allem die Zahlen im zweiten Abschnitt prüfen?\n\nDanke dir und ein schönes Wochenende\nMara',
    { gelesen: false, markiert: true, anhaenge: [anhang('Jahresrückblick Entwurf.pdf', 1.4 * MB)] }),
  post('privat-eingang', person('p4'), 'Fotos vom Wochenende am See', '2026-11-28 08:03',
    'Hallo Lena,\n\nhier wie versprochen die Fotos vom Samstag. Das Licht am Morgen war wirklich besonders, der Nebel lag bis zehn Uhr über dem Wasser. Die anderen Bilder lade ich heute Abend in die gemeinsame Ablage.\n\nWenn du eins davon für den Rundbrief nehmen magst, gern; die Rohdateien schicke ich dir dann auch.\n\nBis bald\nTomasz',
    { anhaenge: [anhang('Eissee am Morgen.jpg', 4.6 * MB, 'n1'), anhang('Wiesen im Nebel.jpg', 3.8 * MB, 'n5'), anhang('Weite im Winter.jpg', 3.9 * MB, 'n7')] }),
  post('privat-eingang', stelle('Stadtbibliothek', 'ausleihe@stadtbibliothek.beispiel.de'), 'Vorbestellung liegt bereit', '2026-11-27 17:20',
    'Guten Tag,\n\nIhre Vorbestellung "Gärten im Winter" liegt ab sofort an der Ausleihe für Sie bereit. Sie können das Buch bis zum 6. Dezember abholen.\n\nIhre Stadtbibliothek', { gelesen: false }),
  post('privat-eingang', person('p3'), 'Plakat für den Wintermarkt', '2026-11-27 15:48',
    'Hallo Lena,\n\nich habe zwei Fassungen für das Plakat gemacht, einmal hell und einmal mit dem Foto vom Markt. Mir gefällt die zweite besser, weil sie aus der Ferne lesbarer ist. Was meinst du?\n\nGruß\nElif',
    { anhaenge: [anhang('Plakat hell.png', 1.2 * MB, 'b5'), anhang('Plakat Markt.jpg', 2.1 * MB, 'n8')] }),
  post('privat-eingang', person('p6'), 'Probe am Dienstag fällt aus', '2026-11-27 11:02',
    'Hallo zusammen,\n\ndie Probe am Dienstag muss leider ausfallen, der Raum wird gestrichen. Wir holen sie am Donnerstag zur gewohnten Zeit nach.\n\nSamuel'),
  post('privat-eingang', stelle('Hausverwaltung Nordring', 'service@hausverwaltung.beispiel.de'), 'Ablesung der Heizkörper am 3. Dezember', '2026-11-26 09:30',
    'Sehr geehrte Bewohnerinnen und Bewohner,\n\nam Mittwoch, dem 3. Dezember, werden zwischen 8 und 12 Uhr die Heizkörper abgelesen. Bitte sorgen Sie dafür, dass die Heizkörper zugänglich sind. Wer an dem Tag nicht da ist, kann einen Nachbarn bitten oder einen Ersatztermin vereinbaren.\n\nMit freundlichen Grüßen\nIhre Hausverwaltung',
    { markiert: true, anhaenge: [anhang('Aushang Ablesung.pdf', 180 * KB)] }),
  post('privat-eingang', person('p7'), 'Spieleabend: wer bringt was mit?', '2026-11-25 20:14',
    'Hi Lena,\n\nfür Freitag habe ich bisher drei Zusagen. Ich mache Suppe, Ruben bringt Brot mit. Hast du Lust, einen Nachtisch beizusteuern? Und kannst du das Würfelspiel mit den Türmen mitbringen?\n\nIda'),
  post('privat-eingang', person('p8'), 'Messwerte vom Wetterhäuschen', '2026-11-24 07:55',
    'Moin Lena,\n\nim Anhang die Messwerte vom Oktober. Auffällig ist der warme Monatsanfang, danach war es fast zwei Wochen gleichbleibend kühl. Die Tabelle hat dieselben Spalten wie letztes Mal.\n\nRuben',
    { anhaenge: [anhang('Messwerte Oktober.csv', 260 * KB), anhang('Verlauf Oktober.png', 420 * KB, 'b2')] }),
  post('privat-eingang', person('p1'), 'Re: Lesekreis im Januar', '2026-11-22 18:40',
    'Gern! Dann treffen wir uns am 14. Januar bei mir. Ich besorge Tee und Gebäck, jede bringt ihre Lieblingsstelle mit.\n\nMara'),
  post('privat-reisen', stelle('Gästehaus am Deich', 'buchung@gaestehaus.beispiel.de'), 'Bestätigung Ihrer Reservierung', '2026-10-02 12:00',
    'Guten Tag Frau Brandt,\n\nwir bestätigen Ihre Reservierung vom 14. bis 19. Oktober für zwei Personen im Zimmer mit Blick auf das Watt. Frühstück gibt es von 7:30 bis 10 Uhr.\n\nWir freuen uns auf Ihren Besuch.'),
  post('privat-reisen', person('p4'), 'Wanderkarte und Zeiten', '2026-10-10 21:12',
    'Hier die Karte mit den drei Strecken. Die lange Runde dauert etwa fünf Stunden, die kurze knapp zwei.\n\nTomasz', { anhaenge: [anhang('Wanderkarte.pdf', 2.4 * MB)] }),
  post('privat-rechnungen', stelle('Stadtwerke', 'rechnung@stadtwerke.beispiel.de'), 'Ihre Rechnung für Oktober', '2026-11-03 06:10',
    'Guten Tag,\n\nIhre Rechnung für Oktober steht bereit. Der Betrag wird wie gewohnt abgebucht.\n\nIhre Stadtwerke', { anhaenge: [anhang('Rechnung 2026-10.pdf', 96 * KB)] }),
  post('privat-rechnungen', stelle('Fahrradwerkstatt Ost', 'werkstatt@fahrrad.beispiel.de'), 'Rechnung Reparatur', '2026-09-18 17:22',
    'Hallo Frau Brandt,\n\nanbei die Rechnung für den Wechsel der Bremsbeläge und das Einstellen der Schaltung. Vielen Dank für den Auftrag.', { anhaenge: [anhang('Rechnung Reparatur.pdf', 142 * KB)] }),
  post('privat-archiv', person('p2'), 'Vortragsfolien', '2026-11-12 11:30',
    'Danke für die Einladung! Die Folien vom Vortrag hänge ich an, die Aufzeichnung folgt.', { anhaenge: [anhang('Vortrag Herbst.odp', 7.8 * MB)] }),
  post('privat-gesendet', ICH, 'Re: Fotos vom Sommerfest', '2026-11-20 19:05',
    'Hallo Tomasz,\n\nvielen Dank für die schönen Bilder! Das dritte nehmen wir für den Rundbrief.\n\nLena', { an: [person('p4')] }),
  post('privat-gesendet', ICH, 'Unterlagen für Mittwoch', '2026-11-19 08:40',
    'Hallo Mara,\n\nhier die Unterlagen für Mittwoch. Ich bin ab halb zehn da.\n\nLena', { an: [person('p1')], anhaenge: [anhang('Tagesordnung.odt', 38 * KB)] }),
  post('privat-entwuerfe', ICH, 'Wunschliste Wintermarkt', '2026-11-26 22:16',
    'Liebe Elif,\n\nfür den Stand bräuchten wir noch', { an: [person('p3')] }),
  post('privat-unerwuenscht', stelle('Unbekannt', 'gewinn@unbekannt.beispiel.de'), 'Sie haben gewonnen', '2026-11-21 03:12',
    'Diese Nachricht wurde als unerwünscht erkannt. Verweise und Bilder sind ausgeschaltet.'),
  post('privat-papierkorb', person('p6'), 'Alte Probenliste', '2026-10-30 14:10', 'Die Liste ist überholt, die neue kommt nächste Woche.'),
  post('verein-eingang', person('p8'), 'Bootshaus: Schlüsselübergabe', '2026-11-28 07:30',
    'Hallo Kasse,\n\nden zweiten Schlüssel für das Bootshaus lege ich am Montag in den Briefkasten. Bitte trag die Übergabe in die Liste ein.\n\nRuben', { gelesen: false, an: [{ name: 'Kasse Ruderverein', adresse: 'kasse@ruderverein.beispiel.de' }] }),
  post('verein-eingang', person('p1'), 'Beiträge für 2027', '2026-11-26 16:05',
    'Hallo,\n\nder Vorstand schlägt vor, die Beiträge für 2027 gleich zu lassen. Kannst du bis zur Versammlung eine Übersicht der Ausgaben vorbereiten?\n\nDanke\nMara (Vorstand)',
    { an: [{ name: 'Kasse Ruderverein', adresse: 'kasse@ruderverein.beispiel.de' }], kopie: [person('p8')], markiert: true, anhaenge: [anhang('Haushalt 2026.ods', 64 * KB)] }),
  post('verein-eingang', person('p7'), 'Neue Mitglieder im Dezember', '2026-11-23 10:44',
    'Hallo zusammen,\n\nim Dezember kommen drei neue Mitglieder dazu. Die Aufnahmebögen liegen im Ordner im Bootshaus.\n\nIda', { an: [{ name: 'Kasse Ruderverein', adresse: 'kasse@ruderverein.beispiel.de' }] }),
  post('verein-gesendet', { name: 'Kasse Ruderverein', adresse: 'kasse@ruderverein.beispiel.de' }, 'Erinnerung: Beitrag', '2026-11-10 09:00',
    'Liebe Mitglieder,\n\neine freundliche Erinnerung an den Jahresbeitrag. Vielen Dank allen, die schon überwiesen haben.', { an: [{ name: 'Alle Mitglieder', adresse: 'mitglieder@ruderverein.beispiel.de' }] }),
  post('verein-archiv', person('p8'), 'Bilder vom Anrudern', '2026-04-12 18:30', 'Ein paar Bilder vom Anrudern, das Wetter hat gehalten.', { anhaenge: [anhang('Steg am Morgen.jpg', 3.2 * MB, 'v11')] }),
]);

/** Was beim Abrufen neu hereinkommt (je Abruf eine Nachricht, danach nichts mehr) */
export const NEUE = /** @type {Nachricht[]} */ ([
  post('privat-eingang', person('p3'), 'Kurze Frage zum Plakat', '2026-11-28 11:05',
    'Hallo Lena,\n\nmagst du für das Plakat lieber die Schrift mit Serifen oder die schlichte? Ich brauche die Entscheidung bis morgen früh.\n\nElif', { gelesen: false }),
  post('verein-eingang', person('p6'), 'Halle am Samstag', '2026-11-28 11:20',
    'Die Halle ist am Samstag von 10 bis 14 Uhr für uns reserviert. Wer hilft beim Aufbau?\n\nSamuel', { gelesen: false, an: [{ name: 'Kasse Ruderverein', adresse: 'kasse@ruderverein.beispiel.de' }] }),
]);

/** Größe deutsch: 4,6 MB, 820 KB */
export function groesseText(bytes) {
  const einheiten = ['Byte', 'KB', 'MB', 'GB'];
  let wert = bytes;
  let i = 0;
  while (wert >= 1024 && i < einheiten.length - 1) {
    wert /= 1024;
    i++;
  }
  const stellen = i === 0 || wert >= 100 ? 0 : 1;
  return `${wert.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen })} ${einheiten[i]}`;
}

const tagVorher = (iso, tage) => {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() - tage);
  return d.toISOString().slice(0, 10);
};
const WOCHENTAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

/** Zeit in der Liste: heute 10:42, Gestern, Wochentag in dieser Woche, sonst 22.11.2026 */
export function zeitKurz(zeit) {
  const [tag, uhr] = zeit.split(' ');
  if (tag === HEUTE) return uhr;
  if (tag === tagVorher(HEUTE, 1)) return 'Gestern';
  if (tag > tagVorher(HEUTE, 7)) return WOCHENTAGE[new Date(`${tag}T12:00:00`).getDay()];
  return tag.split('-').reverse().join('.');
}

/** Zeit lang: 28.11.2026, 10:42 */
export const zeitLang = (zeit) => {
  const [tag, uhr] = zeit.split(' ');
  return `${tag.split('-').reverse().join('.')}, ${uhr}`;
};

/** Jetzt als Zeit der Demo */
export function jetzt() {
  const d = new Date();
  return `${HEUTE} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** Kontakt als Text: Name <adresse> */
export const kontaktText = (/** @type {Kontakt} */ k) => `${k.name} <${k.adresse}>`;

/** Adressen aus einer Eingabe "a@b.de, Name <c@d.de>"; ungültige als Fehler */
export function leseAdressen(text) {
  const teile = text
    .split(/[,;]/)
    .map((t) => t.trim())
    .filter(Boolean);
  /** @type {Kontakt[]} */
  const gut = [];
  /** @type {string[]} */
  const falsch = [];
  for (const t of teile) {
    const m = t.match(/^(.*)<([^>]+)>$/);
    const adresse = (m ? m[2] : t).trim();
    const name = (m ? m[1] : '').trim().replace(/^"|"$/g, '');
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adresse)) gut.push({ name: name || adresse, adresse });
    else falsch.push(t);
  }
  return { gut, falsch };
}
