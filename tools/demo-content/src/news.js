// Nachrichten: Titelseite mit Aufmacher, Ressorts, Eilmeldung, Liveticker und Meistgelesen. Alles erfunden.
export const news = {
  title: 'Tagesblick',
  breaking: 'Eilmeldung: Sturmtief erreicht die Küste früher als erwartet, Fähren bleiben im Hafen',
  sections: ['Politik', 'Wirtschaft', 'Wissen', 'Kultur', 'Sport', 'Region'],
  lead: {
    id: 'n1', section: 'Wissen', time: '08:12', author: 'p5', minutes: 6,
    title: 'Neue Messreihe zeigt: Seen erwärmen sich schneller als die Luft',
    teaser: 'Forschende haben zwanzig Jahre Daten aus vierzig Seen ausgewertet. Die Ergebnisse überraschen selbst Fachleute.',
  },
  stories: [
    { id: 'n2', section: 'Region', time: '07:40', title: 'Brücke über den Kanal wird ab Montag halbseitig gesperrt', teaser: 'Die Bauarbeiten dauern voraussichtlich bis zum Frühjahr.' },
    { id: 'n3', section: 'Wirtschaft', time: '07:05', title: 'Handwerksbetriebe suchen weiter Nachwuchs', teaser: 'Fast jede dritte Lehrstelle blieb in diesem Jahr unbesetzt.' },
    { id: 'n4', section: 'Kultur', time: '06:55', title: 'Stadttheater zeigt Klassiker in neuer Fassung', teaser: 'Die Premiere war nach wenigen Stunden ausverkauft.' },
    { id: 'n5', section: 'Sport', time: '06:30', title: 'Heimverein dreht Spiel in der Nachspielzeit', teaser: 'Zwei Tore in vier Minuten sichern den Klassenerhalt.' },
    { id: 'n6', section: 'Politik', time: '06:10', title: 'Gemeinderat beschließt neues Radwegenetz', teaser: 'Bis 2030 sollen alle Ortsteile verbunden sein.' },
    { id: 'n7', section: 'Wissen', time: '05:50', title: 'Wie Zugvögel sich am Magnetfeld orientieren', teaser: 'Ein Experiment liefert neue Hinweise auf einen inneren Kompass.' },
    { id: 'n8', section: 'Region', time: '05:20', title: 'Wochenmarkt zieht auf den Rathausplatz', teaser: 'Händler hoffen auf mehr Laufkundschaft.' },
    { id: 'n9', section: 'Kultur', time: '04:45', title: 'Stadtbibliothek verlängert Öffnungszeiten', teaser: 'Künftig auch sonntags von zehn bis sechzehn Uhr.' },
  ],
  live: [
    { time: '08:31', text: 'Wetterdienst hebt Warnstufe für die Inseln an.' },
    { time: '08:20', text: 'Erste Fährverbindungen für den Nachmittag gestrichen.' },
    { time: '08:02', text: 'Böen bis 110 km/h an der Westküste gemessen.' },
    { time: '07:45', text: 'Schulen auf den Inseln bleiben heute geschlossen.' },
  ],
  mostRead: ['n1', 'n5', 'n2', 'n7', 'n3'],
  weather: { city: 'Kiel', temp: 7, text: 'stürmisch', high: 9, low: 4 },
};
