// Darstellung im Menü Ansicht (Vorgabe 0.4, F2): Hell, Dunkel, System und Schriftgröße wirken auf denselben Speicher
// wie die Werkzeugleiste des Katalogs (demo-kit), bleiben also über Sitzungen und Fenster hinweg erhalten.
// ⌘+ und ⌘- gehören dem Zoom, darum Schrift über ⌥⌘+, ⌥⌘- und ⌥⌘0.
import { prefs, setTheme, stepScale, SCALE } from '@designkatalog/demo-kit';

/** Pixel je rem bei der aktuellen Schriftgröße (die Werkzeugleiste setzt font-size am html) */
export const remPx = () => 16 * prefs.scale;

/** @returns {import('./befehle.js').Befehl[]} */
export function darstellungsBefehle() {
  const prozent = () => `${Math.round(prefs.scale * 100)} %`;
  return [
    { id: 'thema-hell', label: 'Hell', radio: true, checked: () => prefs.theme === 'light', run: () => setTheme('light') },
    { id: 'thema-dunkel', label: 'Dunkel', radio: true, checked: () => prefs.theme === 'dark', run: () => setTheme('dark') },
    { id: 'thema-system', label: 'Wie das System', radio: true, checked: () => prefs.theme === 'system', run: () => setTheme('system') },
    {
      id: 'schrift-groesser',
      label: 'Schrift größer',
      icon: 'magnifying-glass-plus',
      shortcut: '⌥⌘+',
      bereit: () => (prefs.scale < SCALE.max ? true : `Größer als ${prozent()} geht nicht`),
      run: () => stepScale(1),
    },
    {
      id: 'schrift-kleiner',
      label: 'Schrift kleiner',
      icon: 'magnifying-glass-minus',
      shortcut: '⌥⌘-',
      bereit: () => (prefs.scale > SCALE.min ? true : `Kleiner als ${prozent()} geht nicht`),
      run: () => stepScale(-1),
    },
    {
      id: 'schrift-normal',
      label: () => `Schrift normal (jetzt ${prozent()})`,
      shortcut: '⌥⌘0',
      bereit: () => (prefs.scale !== SCALE.base ? true : 'Die Schrift hat schon die normale Größe'),
      run: () => stepScale(0),
    },
  ];
}

/** Abschnitt Darstellung für das Menü Ansicht */
export const DARSTELLUNG = [{ kopf: 'Darstellung' }, 'thema-hell', 'thema-dunkel', 'thema-system', { sep: true }, 'schrift-groesser', 'schrift-kleiner', 'schrift-normal'];
