// Hilfsklassen (Vorgabe 1.18 und Abschnitt 4, Hilfen). Ganze Zeichenketten, damit Tailwind sie findet.

/** Fokus außen: Knöpfe, Verweise, Karten. 2 px Akzentfläche, 2 px Abstand */
export const FOCUS_RING = 'sb-fokus';
/** Fokus innen: Teile in Schienen (Segment), Zellen, Einträge in Listen */
export const FOCUS_RING_INSET = 'sb-fokus-innen';
/** Feld in Bearbeitung: Mulde bleibt, Akzentrahmen 2 px außen (focus-within am Feldrahmen) */
export const FOCUS_RING_FIELD = 'sb-fokus-feld';

/** Nur für Vorleser sichtbar */
export const VISUALLY_HIDDEN = 'sb-nur-vorleser';

/** Text in einer Zeile kürzen, Ende mit Auslassung */
export const TRUNCATE = 'min-w-0 truncate';
/** Pfad vorn kürzen, das Ende bleibt sichtbar */
export const TRUNCATE_START = 'min-w-0 sb-kuerzen-vorn';

/** Ganze Fläche klickbar: am Verweis, die Fläche selbst braucht relative */
export const STRETCHED_LINK = "after:absolute after:inset-0 after:content-['']";

/** Werte nie mitten umbrechen (Zahl mit Einheit, Kennung, Tastenkürzel) */
export const NO_WRAP = 'whitespace-nowrap';

/** Rollfeld ohne sichtbare Leiste (Reiter, Pfad, Chips) */
export const NO_SCROLLBAR = 'sb-ohne-leiste';

/**
 * Unsichtbare Trefferfläche: mindestens 44 px hoch und breit, mittig über dem Teil, ohne die sichtbare Gestalt zu
 * ändern (Tippfläche am Telefon). Das Teil selbst braucht keine eigene Lage; relative steht hier mit.
 */
export const TOUCH_TARGET =
  "relative after:absolute after:top-1/2 after:left-1/2 after:size-11 after:min-h-full after:min-w-full after:-translate-1/2 after:content-['']";

/** Zeile in Zeilenhöhe (34 px): auf Tippgeräten mindestens 44 px hoch */
export const TOUCH_ROW = 'pointer-coarse:min-h-11';

/** Lange Wörter in Titeln: erst Silbentrennung (lang de), sonst an beliebiger Stelle statt überzulaufen */
export const WRAP_WORDS = 'hyphens-auto [overflow-wrap:anywhere]';
