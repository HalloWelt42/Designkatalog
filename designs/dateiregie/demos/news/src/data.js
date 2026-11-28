// Ergänzungen zu den gemeinsamen Nachrichten (alles erfunden, neutral): Texte der Meldungen, Verfasser,
// ältere Meldungen je Ressort, Beschreibung der Ressorts, kommende Einträge des Livetickers, Wettervorschau.

/** Meldung zur Eilmeldung (Ziel des Bandes). */
export const breakingStory = {
  id: 'n10',
  section: 'Region',
  time: '08:35',
  title: 'Sturmtief an der Küste: Was heute gilt',
  teaser: 'Fähren bleiben im Hafen, Schulen auf den Inseln geschlossen. Ein Überblick über die wichtigsten Hinweise.',
};

/** Ältere Meldungen je Ressort (für Ressortansicht und Ressortkacheln). */
export const archive = [
  { id: 'a1', section: 'Politik', day: 'Gestern', time: '18:20', title: 'Kreistag vertagt Entscheidung über neue Buslinie', teaser: 'Zuerst soll eine Befragung der Fahrgäste ausgewertet werden.' },
  { id: 'a2', section: 'Politik', day: 'Gestern', time: '11:05', title: 'Bürgersprechstunde zieht ins Stadtteilhaus', teaser: 'Die Termine bleiben gleich, nur der Ort ändert sich.' },
  { id: 'a3', section: 'Wirtschaft', day: 'Gestern', time: '16:40', title: 'Hafenbetriebe melden ruhiges Quartal', teaser: 'Der Umschlag liegt leicht über dem Vorjahr.' },
  { id: 'a4', section: 'Wirtschaft', day: 'Gestern', time: '09:15', title: 'Neue Werkstätten im alten Güterbahnhof', teaser: 'Zwölf kleine Betriebe teilen sich künftig eine Halle.' },
  { id: 'a5', section: 'Wissen', day: 'Gestern', time: '15:30', title: 'Sternwarte öffnet Kuppel für Schulklassen', teaser: 'Im Winter sind wieder Führungen am frühen Abend möglich.' },
  { id: 'a6', section: 'Wissen', day: 'Gestern', time: '10:10', title: 'Warum Herbstlaub unterschiedlich schnell fällt', teaser: 'Feuchtigkeit und Wind spielen eine größere Rolle als gedacht.' },
  { id: 'a7', section: 'Kultur', day: 'Gestern', time: '20:00', title: 'Chor sucht neue Stimmen für das Frühjahrskonzert', teaser: 'Proben finden dienstags im Gemeindesaal statt.' },
  { id: 'a8', section: 'Kultur', day: 'Gestern', time: '12:45', title: 'Kleine Galerie zeigt Holzschnitte aus der Region', teaser: 'Die Ausstellung läuft bis Ende Januar.' },
  { id: 'a9', section: 'Sport', day: 'Gestern', time: '21:30', title: 'Handballerinnen gewinnen Auswärtsspiel deutlich', teaser: 'Schon zur Pause lag das Team mit sechs Toren vorn.' },
  { id: 'a10', section: 'Sport', day: 'Gestern', time: '14:00', title: 'Laufgruppe startet wieder am Seeufer', teaser: 'Treffpunkt ist jeden Samstag um neun Uhr am Bootshaus.' },
  { id: 'a11', section: 'Region', day: 'Gestern', time: '17:50', title: 'Neue Bänke für den Uferweg', teaser: 'Die Stadt hat zwanzig Sitzplätze ergänzt.' },
  { id: 'a12', section: 'Region', day: 'Gestern', time: '08:30', title: 'Fundbüro zieht ins Rathaus', teaser: 'Abgegeben und abgeholt wird künftig im Erdgeschoss.' },
];

/** Autorin und Lesedauer je Meldung (die Hauptmeldung bringt beides selbst mit). */
export const bylines = {
  n2: { author: 'p8', minutes: 2 },
  n3: { author: 'p2', minutes: 4 },
  n4: { author: 'p6', minutes: 3 },
  n5: { author: 'p7', minutes: 3 },
  n6: { author: 'p1', minutes: 4 },
  n7: { author: 'p5', minutes: 5 },
  n8: { author: 'p4', minutes: 2 },
  n9: { author: 'p3', minutes: 2 },
  n10: { author: 'p1', minutes: 3 },
};

/** Text je Meldung als Blöcke (p, h2, quote, list). Ohne Eintrag gilt der Anriss als Text. */
export const bodies = {
  n1: [
    { type: 'p', text: 'Zwanzig Jahre lang haben Messbojen in vierzig Seen jede Stunde die Wassertemperatur aufgezeichnet. Die Auswertung zeigt ein klares Bild: Das Oberflächenwasser hat sich im Mittel stärker erwärmt als die Luft darüber.' },
    { type: 'p', text: 'Besonders deutlich ist der Anstieg in flachen Seen mit wenig Zufluss. Dort wärmt sich das Wasser im Frühjahr früher auf und kühlt im Herbst später ab. Die warme Zeit im Jahr wird dadurch länger.' },
    { type: 'h2', text: 'Warum das Wasser schneller reagiert' },
    { type: 'p', text: 'Ein Grund sind kürzere Phasen mit Eis. Eis wirft Sonnenlicht zurück, offenes Wasser nimmt es auf. Fehlt das Eis, speichert der See mehr Wärme, die er bis in den Sommer mitnimmt.' },
    { type: 'quote', text: 'Wir hatten mit einem Anstieg gerechnet, aber nicht mit diesem Tempo in den flachen Seen.' },
    { type: 'p', text: 'Auch der Wind spielt eine Rolle. Wo er schwächer wird, mischen sich warme und kalte Schichten seltener. Die obere Schicht bleibt warm, die Tiefe bekommt weniger Sauerstoff.' },
    { type: 'h2', text: 'Was die Messreihe zeigt' },
    { type: 'list', items: ['Das Oberflächenwasser wurde im Mittel deutlich wärmer, in flachen Seen am stärksten', 'Die Eisdecke hält im Schnitt drei Wochen kürzer', 'Warme Schichten bleiben im Sommer länger stabil'] },
    { type: 'p', text: 'Die Forschenden wollen die Bojen nun um Messungen in der Tiefe ergänzen. Erste Ergebnisse dazu erwarten sie im kommenden Herbst.' },
  ],
  n2: [
    { type: 'p', text: 'Ab Montag steht auf der Kanalbrücke nur noch eine Fahrspur je Richtung zur Verfügung. Fuß- und Radwege bleiben offen, werden aber zeitweise auf die Gegenseite verlegt.' },
    { type: 'p', text: 'Die Arbeiten betreffen die Fahrbahndecke und die Geländer. Umleitungen sind über die nördliche Ringstraße ausgeschildert.' },
  ],
  n3: [
    { type: 'p', text: 'Fast jede dritte Lehrstelle im Handwerk blieb in diesem Jahr unbesetzt. Besonders gesucht sind Auszubildende in Bau- und Ausbauberufen.' },
    { type: 'h2', text: 'Neue Wege zur Lehre' },
    { type: 'p', text: 'Betriebe setzen vermehrt auf Probetage und Praktika in den Ferien. Die Kammer bietet dafür eine gemeinsame Übersicht an.' },
  ],
  n4: [
    { type: 'p', text: 'Das Stadttheater zeigt einen Klassiker in einer gekürzten, neu übersetzten Fassung. Die Inszenierung kommt mit vier Darstellenden und wenigen Requisiten aus.' },
    { type: 'p', text: 'Für die Premiere gab es nach wenigen Stunden keine Karten mehr. Weitere Vorstellungen sind für Januar geplant.' },
  ],
  n5: [
    { type: 'p', text: 'Lange sah es nach einer Niederlage aus. Dann trafen die Gastgeber in der Nachspielzeit zweimal innerhalb von vier Minuten.' },
    { type: 'quote', text: 'So ein Ende erlebt man vielleicht einmal in einer Saison.' },
    { type: 'p', text: 'Mit dem Sieg ist der Klassenerhalt drei Spieltage vor Schluss gesichert.' },
  ],
  n6: [
    { type: 'p', text: 'Der Gemeinderat hat ein neues Radwegenetz beschlossen. Bis 2030 sollen alle Ortsteile über durchgehende Wege verbunden sein.' },
    { type: 'list', items: ['Zuerst entstehen die Verbindungen zu den Schulen', 'Bestehende Wege werden verbreitert', 'An Kreuzungen kommen eigene Ampelphasen hinzu'] },
  ],
  n7: [
    { type: 'p', text: 'In einem Versuch mit abgeschirmten Volieren konnten Forschende zeigen, wie stark Zugvögel auf kleine Änderungen des Magnetfelds reagieren.' },
    { type: 'p', text: 'Die Ergebnisse stützen die Annahme eines inneren Kompasses, der mit Licht zusammenarbeitet. Wie genau er funktioniert, bleibt offen.' },
  ],
  n8: [
    { type: 'p', text: 'Ab Dezember findet der Wochenmarkt auf dem Rathausplatz statt. Die Händler erhoffen sich dort mehr Laufkundschaft.' },
    { type: 'p', text: 'Markttage bleiben Mittwoch und Samstag, jeweils von acht bis dreizehn Uhr.' },
  ],
  n9: [
    { type: 'p', text: 'Die Stadtbibliothek öffnet künftig auch sonntags von zehn bis sechzehn Uhr. Möglich machen das neue Selbstverbuchungsplätze.' },
    { type: 'p', text: 'Beratung gibt es am Sonntag nicht, Rückgabe und Ausleihe laufen über die Geräte im Eingang.' },
  ],
  n10: [
    { type: 'p', text: 'Das Sturmtief hat die Küste am frühen Morgen erreicht, einige Stunden früher als vorhergesagt. Der Wetterdienst rechnet bis zum Abend mit schweren Sturmböen.' },
    { type: 'h2', text: 'Was jetzt gilt' },
    { type: 'list', items: ['Fähren zu den Inseln fahren bis auf Weiteres nicht', 'Schulen auf den Inseln bleiben heute geschlossen', 'Uferwege und Stege sollten gemieden werden'] },
    { type: 'p', text: 'Aktuelle Hinweise stehen im Liveticker auf der Titelseite.' },
  ],
};

/** Ressorts: kurzer Satz und Symbol. */
// art: Kategoriefarbe aus den Farben der Dateiarten; sie erscheint nur am Symbol, nie als Fläche (Vorgabe 5.6).
export const sectionInfo = {
  Politik: { text: 'Was in Rat, Kreis und Land entschieden wird und was es für den Alltag bedeutet.', icon: 'landmark', art: 'dokument' },
  Wirtschaft: { text: 'Betriebe, Arbeit und Handel in der Region.', icon: 'chart-line', art: 'tabelle' },
  Wissen: { text: 'Forschung, Natur und Technik, verständlich erklärt.', icon: 'flask', art: 'code' },
  Kultur: { text: 'Bühne, Bücher, Musik und Ausstellungen.', icon: 'masks-theater', art: 'bild' },
  Sport: { text: 'Vereine, Spiele und Ergebnisse von hier.', icon: 'futbol', art: 'video' },
  Region: { text: 'Neues aus Stadt und Umland.', icon: 'map-location-dot', art: 'audio' },
};

/** Kommende Einträge des Livetickers, in dieser Reihenfolge. */
export const liveQueue = [
  { time: '08:36', text: 'Polizei sperrt den Uferweg zwischen Hafen und Leuchtturm.' },
  { time: '08:41', text: 'Erste umgestürzte Bäume im Stadtpark gemeldet, verletzt wurde niemand.' },
  { time: '08:47', text: 'Busse in die Küstenorte fahren mit Verspätung.' },
  { time: '08:52', text: 'Wetterdienst: Höhepunkt des Sturms gegen Mittag erwartet.' },
  { time: '08:58', text: 'Stadtwerke melden kurze Stromausfälle in zwei Ortsteilen, die Versorgung läuft wieder.' },
  { time: '09:05', text: 'Fährbetrieb: Entscheidung über den Abend fällt um 15 Uhr.' },
];

/** Wetter: Wind und drei Tage Vorschau (die gemeinsamen Inhalte liefern Ort und heute). */
export const weatherExtra = {
  wind: 'Böen bis 110 km/h',
  forecast: [
    { day: 'Sonntag', icon: 'cloud-showers-heavy', high: 8, low: 3 },
    { day: 'Montag', icon: 'cloud-sun', high: 9, low: 2 },
    { day: 'Dienstag', icon: 'sun', high: 10, low: 1 },
  ],
};

/** Aufrufe heute je Meldung (für Meistgelesen). */
export const reads = { n1: 18420, n5: 12960, n2: 9870, n7: 7315, n3: 5240, n10: 15110 };
