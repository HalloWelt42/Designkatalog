// Tastenkürzel in der Schreibweise der Menüs (⇧⌘N, ⌥⌘+, ⇧F5): Lesarten eines Tastendrucks, Vorrang der Textfelder
// und die Suche eines Kürzels in Menüeinträgen. Eine Wahrheit für Menüleiste, Kontextmenü und Programme.
//
//   const lesarten = kuerzelVon(event);              // ['⇧⌘N'] oder für ⌘= zugleich ['⌘=', '⌘+']
//   const treffer = findeKuerzel(items, lesarten);   // Menüeintrag (auch in Untermenüs) oder null
//   if (treffer && !kuerzelImFeld(event, treffer.shortcut, treffer.inFields)) ...
//   if (sperrenderDialog(leiste)) return;           // offener modaler Dialog außerhalb der Leiste hat Vorrang
//
// Die Schreibweise eines Kürzels ist frei: Umschalttasten in jeder Reihenfolge (⌘⇧N wie ⇧⌘N), Buchstaben groß oder
// klein; verglichen wird in der Grundform ⌃⌥⇧⌘ plus Taste (normalisiereKuerzel).

/** Zeichen, die je nach Belegung mit oder ohne Umschalt entstehen; sie gelten in beiden Lesarten */
const SYMBOLTASTEN = new Set(['+', '-', '=', '[', ']', '/', ',', '.', ';', "'", '`', '\\', '*']);
/** Umschalttasten in der Reihenfolge der Grundform */
const MODS = ['⌃', '⌥', '⇧', '⌘'];
/** Namen der Sondertasten in der Schreibweise der Menüs */
const NAMEN = {
  Backspace: '⌫',
  Delete: '⌦',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
  Enter: '↩',
  Escape: '⎋',
  Tab: '⇥',
};
/** Lage der Taste (event.code), wenn die Wahltaste das Zeichen verändert */
const CODES = {
  Equal: '=',
  Minus: '-',
  BracketLeft: '[',
  BracketRight: ']',
  Slash: '/',
  NumpadAdd: '+',
  NumpadSubtract: '-',
  Comma: ',',
  Period: '.',
  Semicolon: ';',
  Quote: "'",
  Backquote: '`',
  Backslash: '\\',
  NumpadMultiply: '*',
  NumpadDivide: '/',
};

/**
 * Grundform eines Kürzels: Umschalttasten in der Reihenfolge ⌃⌥⇧⌘, dann die Taste (Buchstaben groß).
 * normalisiereKuerzel('⌘⇧n') === '⇧⌘N'
 * @param {string} kuerzel
 */
export function normalisiereKuerzel(kuerzel) {
  const zeichen = [...(kuerzel ?? '')];
  const taste = zeichen.filter((z) => !MODS.includes(z)).join('');
  const mods = MODS.filter((m) => zeichen.includes(m)).join('');
  return mods + (taste.length === 1 ? taste.toUpperCase() : taste);
}

/**
 * Kürzel eines Tastendrucks in der Schreibweise der Menüs. Weil Tastaturbelegungen Zeichen unterschiedlich legen,
 * entstehen mehrere Lesarten (aus event.key und aus event.code); Zeichen wie + gelten mit und ohne Umschalt,
 * Funktionstasten heißen F1 bis F12.
 * @param {KeyboardEvent} event
 * @returns {string[]}
 */
export function kuerzelVon(event) {
  const mods = (/** @type {boolean} */ shift) =>
    `${event.ctrlKey ? '⌃' : ''}${event.altKey ? '⌥' : ''}${shift ? '⇧' : ''}${event.metaKey ? '⌘' : ''}`;
  const tasten = new Set();
  const key = event.key ?? '';
  if (/** @type {Record<string, string>} */ (NAMEN)[key]) tasten.add(/** @type {Record<string, string>} */ (NAMEN)[key]);
  else if (/^F\d{1,2}$/.test(key)) tasten.add(key);
  else if (key.length === 1) tasten.add(key.toUpperCase());
  const code = event.code ?? '';
  if (/^Key[A-Z]$/.test(code)) tasten.add(code.slice(3));
  else if (/^Digit\d$/.test(code)) tasten.add(code.slice(5));
  else if (/** @type {Record<string, string>} */ (CODES)[code]) tasten.add(/** @type {Record<string, string>} */ (CODES)[code]);
  if (tasten.has('=')) tasten.add('+');
  /** @type {string[]} */
  const out = [];
  for (const t of tasten) {
    out.push(mods(event.shiftKey) + t);
    if (SYMBOLTASTEN.has(t)) out.push(mods(false) + t);
  }
  return out;
}

/** Kürzel, die ein Textfeld selbst braucht (Auswahl, Ablage, Rückgängig, Springen) */
const TEXTKUERZEL = new Set(['⌘A', '⌘C', '⌘V', '⌘X', '⌘Z', '⇧⌘Z', '⌘←', '⌘→', '⌘↑', '⌘↓', '⌘⌫']);

/**
 * Gehört der Tastendruck dem Textfeld, in dem er läuft? Dort gelten nur Kürzel mit Befehlstaste, und die
 * Text-Kürzel bleiben dem Feld. inFields gibt ein Kürzel auch in Feldern frei (F5, ⌃G): true in jedem Feld, ein
 * Selektor nur in Feldern innerhalb eines passenden Bereichs (etwa nur im Code-Editor).
 * @param {KeyboardEvent} event
 * @param {string} kuerzel
 * @param {boolean | string} [inFields]
 */
export function kuerzelImFeld(event, kuerzel, inFields = false) {
  const ziel = /** @type {HTMLElement | null} */ (event.target);
  const feld = ziel?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  if (!feld) return false;
  if (inFields === true || (typeof inFields === 'string' && inFields && feld.closest(inFields))) return false;
  const grundform = normalisiereKuerzel(kuerzel);
  return !grundform.includes('⌘') || TEXTKUERZEL.has(grundform);
}

/**
 * Offener modaler Dialog (aria-modal oder dialog:modal), der den Bereich nicht enthält: solange er offen ist,
 * lösen Kürzel außerhalb davon nicht aus, auch nicht, wenn der Fokus im Dialog liegt.
 * @param {Element | null | undefined} bereich
 * @returns {Element | null}
 */
export function sperrenderDialog(bereich) {
  for (const dialog of document.querySelectorAll('[aria-modal="true"], dialog:modal')) {
    if (!bereich || !dialog.contains(bereich)) return dialog;
  }
  return null;
}

/**
 * Sucht den ersten Menüeintrag (auch in Untermenüs), dessen Kürzel zu einer der Lesarten passt; gesperrte Einträge
 * werden gefunden, damit der Aufrufer ihren Grund melden kann.
 * @template {{ type?: string, shortcut?: string, items?: any[] }} T
 * @param {T[]} items
 * @param {string[]} lesarten
 * @returns {T | null}
 */
export function findeKuerzel(items, lesarten) {
  for (const entry of items) {
    if (entry.type === 'separator' || entry.type === 'header') continue;
    if (entry.items?.length) {
      const inner = findeKuerzel(entry.items, lesarten);
      if (inner) return inner;
    } else if (entry.shortcut && lesarten.includes(normalisiereKuerzel(entry.shortcut))) {
      return entry;
    }
  }
  return null;
}
