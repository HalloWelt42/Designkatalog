// Befehle: eine Wahrheit für Menüleiste, Kontextmenü, Tastenkürzel und Kürzelübersicht. Ein Befehl hat Kennung,
// Namen, Symbol, Kürzel (Schreibweise der Menüs: ⇧⌘N, ⌥⌘+), eine Wirkung (run) und sagt über bereit(), ob er gerade
// geht: true oder der Grund, warum nicht (F3). Schalter (checked) und Einfachwahl (radio) zeigen ihren Zustand.
// Die Kürzel führt die Menüleiste der Bibliothek aus (atelier/menu-bar mit shortcuts); jeder Befehl mit Kürzel steht
// darum in einem Menü.

/**
 * @typedef {{
 *   id: string, label: string | (() => string), icon?: string, iconVariant?: 'solid' | 'regular', shortcut?: string,
 *   run: () => void, bereit?: () => true | string, checked?: () => boolean, radio?: boolean, gruppe?: string
 * }} Befehl
 * @typedef {string | { sep: true } | { kopf: string } | { label: string, icon?: string, items: Eintrag[] }} Eintrag
 */

/** @param {Befehl} b */
export const nameVon = (b) => (typeof b.label === 'function' ? b.label() : b.label);

/**
 * Menüeinträge (atelier/menu) aus Befehlskennungen, Trennern, Kopfzeilen und Untermenüs.
 * @param {Eintrag[]} eintraege
 * @param {Map<string, Befehl>} befehle
 * @returns {any[]}
 */
export function menue(eintraege, befehle) {
  return eintraege.map((e, i) => {
    if (typeof e === 'string') {
      const b = befehle.get(e);
      if (!b) throw new Error(`Befehl fehlt: ${e}`);
      const bereit = b.bereit?.() ?? true;
      return {
        id: b.id,
        label: nameVon(b),
        icon: b.checked ? undefined : b.icon,
        iconVariant: b.iconVariant,
        shortcut: b.shortcut,
        checked: b.checked?.(),
        radio: b.radio,
        disabled: bereit !== true,
        reason: bereit === true ? undefined : bereit,
      };
    }
    if ('sep' in e) return { type: 'separator', id: `trenner-${i}` };
    if ('kopf' in e) return { type: 'header', id: `kopf-${i}`, label: e.kopf };
    return { id: `unter-${i}-${e.label}`, label: e.label, icon: e.icon, items: menue(e.items, befehle) };
  });
}

/**
 * Gruppen für die Kürzelübersicht (atelier/shortcut-list) aus den Menüs: je Menü die Befehle mit Kürzel.
 * @param {{ label: string, eintraege: Eintrag[] }[]} menues
 * @param {Map<string, Befehl>} befehle
 */
export function kuerzelGruppen(menues, befehle) {
  /** @param {Eintrag[]} list @returns {string[]} */
  const ids = (list) => list.flatMap((e) => (typeof e === 'string' ? [e] : 'items' in e ? ids(e.items) : []));
  return menues
    .map((m) => ({
      title: m.label,
      items: [...new Set(ids(m.eintraege))]
        .map((id) => befehle.get(id))
        .filter((b) => b?.shortcut)
        .map((b) => ({ label: nameVon(/** @type {Befehl} */ (b)), keys: /** @type {string} */ (b?.shortcut) })),
    }))
    .filter((g) => g.items.length);
}
