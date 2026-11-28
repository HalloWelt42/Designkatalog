// Darstellungseinstellungen, die Katalog und alle Demos teilen (gleicher Ursprung, ein Speicher).
// Eine Wahrheit: dieses Modul liest, speichert und wendet an.

const KEY = 'designkatalog:prefs';

export const THEMES = /** @type {const} */ (['light', 'dark', 'system']);
export const SCALE = { min: 0.8, max: 1.6, step: 0.1, base: 1 };

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return {
      theme: THEMES.includes(raw.theme) ? raw.theme : 'system',
      scale: typeof raw.scale === 'number' ? clampScale(raw.scale) : SCALE.base,
      names: raw.names === true,
    };
  } catch {
    return { theme: 'system', scale: SCALE.base, names: false };
  }
}

function clampScale(value) {
  const rounded = Math.round(value * 10) / 10;
  return Math.min(SCALE.max, Math.max(SCALE.min, rounded));
}

export const prefs = $state(load());

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    // privater Modus: Einstellungen gelten nur für diese Sitzung
  }
}

export function setTheme(theme) {
  prefs.theme = theme;
  save();
}

export function stepScale(direction) {
  prefs.scale = direction === 0 ? SCALE.base : clampScale(prefs.scale + direction * SCALE.step);
  save();
}

export function setNames(on) {
  prefs.names = on;
  save();
}

const media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;

/**
 * Erscheinungsbild aus der Adresse (?thema=light|dark): für eingebettete Vorschauen, die unabhängig vom
 * gespeicherten Erscheinungsbild hell oder dunkel zeigen sollen (Gerätebühne des Katalogs).
 */
const forcedTheme = () => {
  const t = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('thema');
  return t === 'light' || t === 'dark' ? t : null;
};

/** Liefert, ob gerade dunkel gilt (System folgt dem Gerät, die Adresse geht vor). */
export function isDark(theme = forcedTheme() ?? prefs.theme) {
  return theme === 'dark' || (theme === 'system' && !!media?.matches);
}

/**
 * Wendet Erscheinungsbild und Schriftgröße am Wurzelelement an.
 * darkClass: Klasse, mit der das jeweilige Design dunkel schaltet (z. B. "dark").
 */
export function applyPrefs({ darkClass = 'dark' } = {}) {
  const root = document.documentElement;
  root.classList.toggle(darkClass, isDark());
  root.dataset.theme = isDark() ? 'dark' : 'light';
  root.style.colorScheme = isDark() ? 'dark' : 'light';
  root.style.fontSize = `${Math.round(prefs.scale * 100)}%`;
}

/**
 * Übernimmt Änderungen aus anderen Fenstern desselben Ursprungs (Ansicht und eingebettete Demos).
 * Der Browser meldet sie über das storage-Ereignis; das eigene Fenster erhält es nicht.
 */
export function syncPrefsAcrossWindows() {
  const onStorage = (event) => {
    if (event.key !== KEY) return;
    Object.assign(prefs, load());
  };
  addEventListener('storage', onStorage);
  return () => removeEventListener('storage', onStorage);
}

/**
 * Läuft die Seite eingebettet (in der Ansicht des Katalogs) oder als Aufnahme für das Vorschaubild (?aufnahme)?
 * Dann zeigt sich die Werkzeugleiste nicht.
 */
export const isEmbedded = () => {
  if (new URLSearchParams(location.search).has('aufnahme')) return true;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
};

export function onSystemThemeChange(callback) {
  media?.addEventListener('change', callback);
  return () => media?.removeEventListener('change', callback);
}
