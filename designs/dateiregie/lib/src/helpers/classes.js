// Hilfsklassen (Vorgabe 1.14, 5.2 und Abschnitt 4, Hilfen). Ganze Zeichenketten, damit Tailwind sie findet.
// Fokus ohne Ring (Festlegung des Nutzers): Tastaturfokus zeigt sich nur als Flächenwechsel und Schrift.
// Knöpfe und Segmentteile tragen ihren Fokus schon in ihrer Art (actions/classes.js); diese Listen sind für alles andere.

/** Fokus als Fläche: Eintrag, Kachel, Karte, Zeile. Grund weicher Akzent, Schrift Akzent */
export const FOCUS = 'dr-fokus';
/** Fokus an einem Teil, das schon gewählt auf dem weichen Akzent liegt: eine Stufe kräftiger */
export const FOCUS_SELECTED = 'dr-fokus-gewaehlt';
/** Feld in Bearbeitung: kräftigerer Grund (--dr-feld-fokus), Rand --dr-rand-stark, kein Akzentrahmen */
export const FOCUS_FIELD = 'dr-fokus-feld';
/** dasselbe am Rahmen um ein Feld (Suchfeld mit Symbol, Feld mit Knopf) */
export const FOCUS_FIELD_WITHIN = 'dr-fokus-feld-innen';

/** Fläche, deren ganzer Inhalt über einen gestreckten Verweis klickbar ist: zeigt dessen Fokus als Fläche */
export const STRETCHED_SURFACE = 'relative has-[a:focus-visible]:bg-dr-akzent-weich';
/** Ganze Fläche klickbar: am Verweis, die Fläche selbst braucht relative (STRETCHED_SURFACE) */
export const STRETCHED_LINK = "after:absolute after:inset-0 after:content-['']";

/** Nur für Vorleser sichtbar */
export const VISUALLY_HIDDEN = 'dr-nur-vorleser';

/** Text in einer Zeile kürzen, Ende mit Auslassung */
export const TRUNCATE = 'min-w-0 truncate';
/** Pfad vorn kürzen, das Ende bleibt sichtbar */
export const TRUNCATE_START = 'min-w-0 dr-kuerzen-vorn';
/** Namen und Pfade brechen an beliebiger Stelle um, statt überzulaufen (Vorgabe 4, truncate) */
export const WRAP_ANYWHERE = 'dr-umbruch';

/** Werte nie mitten umbrechen (Zahl mit Einheit, Kennung, Tastenkürzel) */
export const NO_WRAP = 'whitespace-nowrap';

/**
 * Unsichtbar vergrößerte Tippfläche bei grobem Zeiger (5.2: button.klein::after, inset -4px).
 * Die sichtbare Gestalt bleibt gleich; relative steht hier mit.
 */
export const TOUCH_TARGET = "relative pointer-coarse:after:absolute pointer-coarse:after:-inset-1 pointer-coarse:after:content-['']";

/**
 * Unsichtbare Tippfläche 44 x 44 px um ein winziges Teil (Schließen im Chip, 20 px), mittig darüber gelegt: bei grobem
 * Zeiger und am Telefon (Fenster unter 37,5rem) auch mit feinem Zeiger (5.2). Die sichtbare Gestalt bleibt gleich.
 */
export const TOUCH_TARGET_WIDE =
  "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-11 pointer-coarse:after:-translate-1/2 pointer-coarse:after:content-[''] max-[37.5rem]:after:absolute max-[37.5rem]:after:top-1/2 max-[37.5rem]:after:left-1/2 max-[37.5rem]:after:size-11 max-[37.5rem]:after:-translate-1/2 max-[37.5rem]:after:content-['']";

/** Zelle als Tippfläche um ein kleines Teil (Haken in td.wahl): mindestens 44 x 44 px bei grobem Zeiger */
export const TOUCH_CELL = 'pointer-coarse:grid pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:place-items-center';
