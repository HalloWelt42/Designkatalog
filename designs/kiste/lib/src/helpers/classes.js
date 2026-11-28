// Hilfsklassen (Vorgabe 1.13, 5 und Abschnitt 4, Hilfen). Ganze Zeichenketten, damit Tailwind sie findet.
// Fokus ohne Ring (Festlegung des Nutzers): Tastaturfokus zeigt sich nur als Fläche und Schrift.
// Tasten tragen ihren Fokus schon in ihrer Art (actions/classes.js); diese Listen sind für alles andere.

/** Fokus als Fläche: Zeile, Kachel, Karte, Eintrag. Messingfläche, Schrift und Symbole --ki-auf-messing */
export const FOCUS = 'ki-fokus';
/** Fokus an einem Teil auf einer Tintenfläche (gewählt, aktiv): --ki-tinte-weich mit Papierschrift */
export const FOCUS_ON_INK = 'ki-fokus-tinte';
/** Feld in Bearbeitung: Feldgrund --ki-messing-flaeche, Rand bleibt --ki-feld-rand, kein Schein */
export const FOCUS_FIELD = 'ki-fokus-feld';
/** dasselbe am Rahmen um ein Feld (Suchfeld mit Symbol, Mengenfeld mit Einheit) */
export const FOCUS_FIELD_WITHIN = 'ki-fokus-feld-innen';
/** Beschriftung über einem Feld, solange das Feld den Fokus hat (am Feldrahmen group/feld): Messingschrift 700 */
export const FOCUS_FIELD_LABEL = 'group-focus-within/feld:text-ki-messing-schrift group-focus-within/feld:font-bold';

/** Fläche, deren ganzer Inhalt über einen gestreckten Verweis klickbar ist: zeigt dessen Fokus als Messingfläche */
export const STRETCHED_SURFACE = 'relative has-[a:focus-visible]:bg-ki-messing has-[a:focus-visible]:text-ki-auf-messing';
/** Ganze Fläche klickbar: am Verweis, die Fläche selbst braucht STRETCHED_SURFACE */
export const STRETCHED_LINK = "after:absolute after:inset-0 after:content-['']";

/** Nur für Vorleser sichtbar */
export const VISUALLY_HIDDEN = 'ki-nur-vorleser';

/** Namen in Zeilen kürzen, Ende mit Auslassung (0.2: nur Namen, Werte brechen um) */
export const TRUNCATE = 'min-w-0 truncate';
/** Pfad vorn kürzen, das Ende bleibt sichtbar */
export const TRUNCATE_START = 'min-w-0 ki-kuerzen-vorn';
/** Werte brechen an beliebiger Stelle um (overflow-wrap: anywhere) */
export const WRAP_ANYWHERE = 'ki-umbruch';
/** Werte nie mitten umbrechen (Zahl mit Einheit, Code, Tastenkürzel) */
export const NO_WRAP = 'whitespace-nowrap';

/** Gesperrt mit Grund (1.13): Zeile klein und leise mit Schloss */
export const REASON = 'inline-flex items-center gap-1.5 text-ki-klein text-ki-tinte-leise';

/**
 * Ersatz für Anheben beim Überfahren (Abschnitt 4, hover-lift): keine Bewegung nach oben, kein Schatten. Hover legt
 * die Fläche eine Papierstufe tiefer (nur mit Zeiger, der überfahren kann, also am Rechner), Drücken schrumpft auf
 * --ki-druck (0,98 am Handy und Tablet, 1 am Rechner und bei verringerter Bewegung). Übergang in --ki-dauer; beides
 * trägt ki-taste (styles/base.css), wie bei allen Tasten.
 */
export const HOVER_LIFT = 'ki-taste';
/** Fläche in Ruhe und die Stufe darunter beim Überfahren */
export const HOVER_LIFT_SURFACES = {
  papier: 'bg-ki-papier hover:bg-ki-papier-weich',
  weich: 'bg-ki-papier-weich hover:bg-ki-papier-tief',
  tief: 'bg-ki-papier-tief hover:bg-ki-papier-linie',
};
