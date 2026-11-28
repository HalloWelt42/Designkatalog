// Hilfsklassen (Vorgabe 1.14, F3, G4 und Abschnitt 4, Hilfen). Ganze Zeichenketten, damit Tailwind sie findet.
// Fokus ohne Ring (Festlegung des Nutzers, 0.4): Tastaturfokus zeigt sich nur als Flächenwechsel und Schrift.
// Knöpfe und Segmentteile tragen ihren Fokus schon in ihrer Art (actions/classes.js); diese Listen sind für alles andere.

/** Fokus als Fläche: Eintrag, Zeile, Kachel, Verweis. Fläche --at-hover, Schrift --at-text */
export const FOCUS = 'at-fokus';
/** Fokus an einem gewählten Teil (auf --at-wahl): tiefere Wahlfläche --at-wahl-fokus, Schrift 600 */
export const FOCUS_SELECTED = 'at-fokus-gewaehlt';
/** Feld mit Schreibmarke: Fläche --at-flaeche-2 statt --at-feld, Rand bleibt --at-rand, kein Ring */
export const FOCUS_FIELD = 'at-fokus-feld';
/** dasselbe am Rahmen um ein Feld (Zahlfeld mit Einheit, Suchfeld mit Symbol) */
export const FOCUS_FIELD_WITHIN = 'at-fokus-feld-innen';
/** Eingabe ohne eigene Gestalt im Feldrahmen (.be-wert input { all: unset }) */
export const BARE_INPUT = 'at-eingabe-bloss';

/** Fläche, deren ganzer Inhalt über einen gestreckten Verweis klickbar ist: zeigt dessen Fokus als Fläche */
export const STRETCHED_SURFACE = 'relative has-[a:focus-visible]:bg-at-hover';
/** Ganze Fläche klickbar: am Verweis, die Fläche selbst braucht relative (STRETCHED_SURFACE) */
export const STRETCHED_LINK = "after:absolute after:inset-0 after:content-['']";

/** Nur für Vorleser sichtbar */
export const VISUALLY_HIDDEN = 'at-nur-vorleser';

/** Text in einer Zeile kürzen, Ende mit Auslassung (Reiter, Ebenenname, Beschriftung) */
export const TRUNCATE = 'min-w-0 truncate';
/** Pfad vorn kürzen, das Ende bleibt sichtbar */
export const TRUNCATE_START = 'min-w-0 at-kuerzen-vorn';
/** Namen und Pfade brechen an beliebiger Stelle um, statt überzulaufen */
export const WRAP_ANYWHERE = 'at-umbruch';
/** Werte nie mitten umbrechen (Zahl mit Einheit, Kennung, Tastenkürzel) */
export const NO_WRAP = 'whitespace-nowrap';

/** Kurzinfo (G4): --at-flaeche-2, Linie --at-rand, Schatten der Menüs, 11,5 px, höchstens 280 px, ohne Zeiger */
export const TIP =
  'pointer-events-none absolute z-95 w-max max-w-at-kurzinfo border border-at-rand bg-at-flaeche-2 px-at-l8 py-at-l4 text-left text-at-status leading-[1.35] font-normal whitespace-normal text-at-text normal-case shadow-at-menue';
/** Lage der Kurzinfo unter dem Auslöser, linksbündig oder rechtsbündig */
export const TIP_PLACE = {
  start: 'top-full left-0 mt-at-l4',
  end: 'top-full right-0 mt-at-l4',
};
/** Auslöser einer Kurzinfo: benannte Gruppe "grund", relativ */
export const TIP_ANCHOR = 'group/grund relative';
/** Kurzinfo erscheint nach 400 ms Überfahren oder sofort beim Fokus im Auslöser, ohne Bewegung */
export const TIP_REVEAL =
  'invisible transition-[visibility] duration-0 group-hover/grund:visible group-hover/grund:delay-400 group-focus-within/grund:visible group-focus-within/grund:delay-0';
/** Grund als zweite Zeile (Menüzeile, Kurzinfo): --at-text-2 */
export const TIP_REASON = 'block text-at-text-2';
