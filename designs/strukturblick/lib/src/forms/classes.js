// Gemeinsame Klassenlisten der Gruppe forms (Vorgabe A5, A8 bis A12, Abschnitt 4). Ganze Zeichenketten, damit
// Tailwind sie findet. Lehre 1: keine Liste enthält eine Breite. Felder sind Blockelemente und füllen ihren Träger;
// Bauteile mit festen Maßen (Haken, Kernwahl, Schalter, Einmalcode-Kästchen) haben feste Größen und schrumpfen nie.

import { FOCUS_RING, FOCUS_RING_INSET, FOCUS_RING_FIELD } from '../helpers/classes.js';

export { FOCUS_RING, FOCUS_RING_INSET, FOCUS_RING_FIELD };

/** Feldrahmen (.feld): beschreibbare Mulde, Zeile mit Symbol, Eingabe und Knöpfen, ohne Ecken */
export const FIELD_BASE = 'flex min-w-0 items-center gap-2 bg-sb-eingabe text-sb-text-1';

/** Innenrand: Standard 12 px, knapp 8 px (Spanne, .br-spanne-felder) */
export const FIELD_PAD = { normal: 'px-3', dense: 'px-2' };

/** Höhe und Schrift je Größe. lg ist die Telefonform (46 px, nie unter 16 px Schrift) */
export const FIELD_SIZES = {
  // eigener Wert in einer Zeile (.br-frei): Zeilenhöhe
  sm: 'min-h-(--sb-zeile) text-sb-klein',
  // Standard: Knopfhöhe
  md: 'min-h-(--sb-knopf-hoehe) text-sb-gross',
  // Telefon: 46 px
  lg: 'min-h-[2.875rem] text-sb-gross',
  // Befehlspalette (.pl-eingabe .feld): Knopfhöhe + 10 px, Titelgröße
  xl: 'min-h-[calc(var(--sb-knopf-hoehe)+0.625rem)] text-sb-titel',
};

/**
 * Zustände des Rahmens. Fokus legt immer den Akzentrahmen außen an (1.18); Fehler und gültig behalten ihre
 * innere 1-px-Linie dabei (Abschnitt 4 validation).
 */
export const FIELD_STATES = {
  idle: 'sb-mulde sb-fokus-feld',
  error:
    '[box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-fehler)] focus-within:[box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-fehler),0_0_0_2px_var(--sb-akzent-flaeche)]',
  success:
    '[box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-gut)] focus-within:[box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-gut),0_0_0_2px_var(--sb-akzent-flaeche)]',
};

/** Gesperrt: Deckkraft 0,45 wie der Knopf, kein Zeiger */
export const FIELD_DISABLED = 'opacity-45 cursor-default';

/** Symbol vorn im Feld (.feld > i) */
export const FIELD_ICON = 'shrink-0 text-sb-text-3';

/** Name im Feld (.tb-feld-name): klein, leise, bricht nie um */
export const FIELD_NAME = 'shrink-0 text-sb-klein whitespace-nowrap text-sb-text-3';

/**
 * Eingabe im Feld: ohne eigene Fläche, Linie und Fokusrahmen (die trägt der Feldrahmen). Überschreibt die
 * Grundstile von @tailwindcss/forms. Auf Telefonen nie unter 16 px, damit nichts heranzoomt.
 */
export const INPUT_RESET =
  'min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 [font:inherit] text-inherit outline-none [box-shadow:none] placeholder:text-sb-text-3 disabled:cursor-default max-sm:text-[max(1rem,1em)]';

/** Werte in Mono (Filter, Optionen, Datum, Spanne) */
export const MONO = 'font-sb-mono text-sb-klein';

/** Beschriftung über dem Feld (.ez-angabe-titel) */
export const FIELD_LABEL = 'text-sb-marke font-semibold text-sb-text-3';

/** Hilfe unter dem Feld (.vw-hilfe) */
export const FIELD_HELP = 'm-0 text-sb-klein text-sb-text-3';

/** Haken (A8): 20 px fest, eingelassen; an erhaben im Akzent; teils mit Strich */
export const CHECK_BOX = 'inline-flex size-5 shrink-0 grow-0 items-center justify-center text-sb-marke';
export const CHECK_STATES = {
  off: 'bg-sb-eingabe sb-mulde text-transparent',
  on: 'bg-sb-akzent-flaeche sb-erhaben-flach text-sb-auf-akzent',
  mixed: 'bg-sb-eingabe sb-mulde text-sb-text-2',
};
/** Vorschlag Hover: Häkchen leise vorzeigen, solange aus */
export const CHECK_HOVER = 'group-hover/haken:text-sb-text-3';
/** Fehler, solange nicht gesetzt: rote Innenlinie statt der einfachen Mulde */
export const CHECK_ERROR = {
  off: 'bg-sb-eingabe text-transparent [box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-fehler)]',
  mixed: 'bg-sb-eingabe text-sb-text-2 [box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-fehler)]',
};

/** Kernwahl (A9): 20 px fest, eckig, gewählt mit leuchtendem Kern 5 px innen */
export const RADIO_BOX = 'relative inline-block size-5 shrink-0 grow-0 bg-sb-eingabe';
export const RADIO_WELL = {
  idle: 'sb-mulde',
  error: '[box-shadow:var(--sb-vertieft),inset_0_0_0_1px_var(--sb-fehler)]',
};
export const RADIO_CORE =
  'absolute inset-[5px] bg-sb-akzent-flaeche shadow-[0_0_calc(6px*var(--sb-leuchten))_var(--sb-akzent-flaeche)]';

/** Beschriftete Wahl (.br-ankreuzen, .an-wahl): Kästchen und Text, klein, ohne Fläche */
// pointer-coarse: auf Touch-Geräten mindestens 44 px Tippfläche über die Beschriftung, das Kästchen bleibt gleich
export const CHOICE_LABEL =
  'group/haken inline-flex items-center gap-2 border-0 bg-transparent p-0 text-left text-sb-klein select-none pointer-coarse:min-h-11';

/** Schalter (A11): 46 x 26 px fest (in rem, damit die Vergrößerung des Katalogs ihn mitnimmt), Mulde mit Schieber 20 px; an in der Akzentfläche */
export const SWITCH_TRACK = 'inline-flex h-[1.625rem] w-[2.875rem] shrink-0 grow-0 items-center p-[0.1875rem] sb-mulde';
export const SWITCH_STATES = {
  off: 'justify-start bg-sb-mulde',
  on: 'justify-end bg-sb-akzent-flaeche',
};
export const SWITCH_KNOB = 'block size-5 shrink-0 bg-sb-panel sb-erhaben-flach';

/** Regler (A12, Abschnitt 4 range): Mulde 6 px, Füllung Akzent, Griff 10 px breit und 4 px über und unter der Mulde */
export const RANGE_TRACK = 'relative h-1.5 bg-sb-mulde sb-mulde';
export const RANGE_FILL = 'absolute inset-y-0 left-0 bg-sb-akzent-flaeche';
export const RANGE_HANDLE =
  'absolute -top-1 -bottom-1 w-2.5 -translate-x-1/2 border-0 bg-sb-panel-2 p-0 sb-erhaben touch-none';

/** Aufklappliste neben einem Feld oder Knopf (H2 kleine Aufklappliste): Zweitfläche erhaben mit ruhigem Schatten */
export const LISTBOX =
  'absolute top-[calc(100%+0.25rem)] left-0 z-20 max-h-80 min-w-full overflow-y-auto bg-sb-panel-2 p-1 sb-erhaben outline-none';
/** Trefferliste als schwebende Karte (Combobox, Abschnitt 4): wie die Palette */
export const LISTBOX_FLOATING =
  'absolute top-[calc(100%+0.25rem)] left-0 z-20 max-h-80 min-w-full overflow-y-auto bg-sb-panel py-1 sb-schwebend outline-none';
export const OPTION =
  'flex min-h-(--sb-zeile) items-center gap-2 px-2 text-sb-klein select-none';
/** Eintrag der Telefonform (Auswahl size lg): 44 px, Grundschrift */
export const OPTION_LG = 'flex min-h-11 items-center gap-2 px-2 text-sb-gross select-none';
/** Eintrag unter Zeiger oder Tastatur (gleich Menüpunkt mit Fokus, H2); der Zeiger setzt ihn mit */
export const OPTION_ACTIVE = 'bg-sb-akzent-weich';
/** Gewählter Eintrag (.pl-eintrag.gewaehlt): Mittelton Creme, Dunkel weicher Akzent */
export const OPTION_SELECTED = 'bg-sb-gewaehlt';
export const OPTION_ENABLED = 'text-sb-text-1 cursor-pointer';
export const OPTION_DISABLED = 'text-sb-text-3 cursor-default';
/** Getroffene Buchstaben (.pl-hl): Akzent, unterstrichen 2 px (700 wird 600, Abschnitt 7.8) */
export const MATCH = 'font-semibold text-sb-akzent underline decoration-2 underline-offset-[3px]';

/** Einmalcode (Abschnitt 4 otp-input): Kästchen fest Knopfhöhe + 10 px im Quadrat, nie mit voller Breite */
export const OTP_ROW = 'inline-flex items-center gap-2';
export const OTP_CELL =
  'size-[calc(var(--sb-knopf-hoehe)+0.625rem)] shrink-0 grow-0 appearance-none border-0 bg-sb-eingabe p-0 text-center font-sb-mono text-sb-titel text-sb-text-1 outline-none caret-sb-akzent';

/** Fortschritt in Blöcken (A15) für die Kennwortstärke: Mulde, Lücke 3 px, Blöcke 14 px hoch */
export const BLOCKS_TRACK = 'grid gap-[3px] bg-sb-mulde p-[3px] sb-mulde';
export const BLOCK_CELL = 'h-3.5';
/** Block offen: Zweitfläche */
export const BLOCK_OPEN = 'bg-sb-panel-2';

/** Zeile mit Angaben (.ez-reihe): umbrechend; die Ausrichtung (unten bündig) setzt FormRow */
export const FORM_ROW = 'flex flex-wrap gap-x-4 gap-y-3';
