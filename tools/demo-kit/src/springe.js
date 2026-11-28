// Sprung zu einem Element nach Kennung (design/name), gemeinsam für Werkzeugleiste (?el=) und Schnellsuche.
// Zuerst der Musterblock mit Anker (Kitchensink: id "el-<design>-<name>"), sonst das erste Element mit dieser Kennung.
// Seiten, die ihren Inhalt nach und nach aufbauen, bekommen bis zu 15 s Zeit, bis das Element da ist.

const FRIST_MS = 15000;

/** @param {string} kennung */
function finde(kennung) {
  return (
    document.getElementById(`el-${kennung.replace('/', '-')}`) ??
    document.querySelector(`[data-el="${CSS.escape(kennung)}"]`)
  );
}

/** Rollt das Ziel in die Mitte und hebt es kurz mit einem Rahmen hervor. @param {Element} ziel */
export function hebeHervor(ziel) {
  ziel.scrollIntoView({ block: 'center' });
  ziel.animate(
    [
      { outline: '3px solid #6aa1ff', outlineOffset: '4px' },
      { outline: '3px solid transparent', outlineOffset: '4px' },
    ],
    { duration: 2000, easing: 'ease-out' },
  );
}

/**
 * Springt zum Element; ist es noch nicht da, wartet der Sprung, bis es erscheint (höchstens 15 s).
 * @param {string} kennung
 * @returns {() => void} bricht ein noch wartendes Springen ab
 */
export function springeZu(kennung) {
  const sofort = finde(kennung);
  if (sofort) {
    hebeHervor(sofort);
    return () => {};
  }
  const beobachter = new MutationObserver(() => {
    const ziel = finde(kennung);
    if (!ziel) return;
    beobachter.disconnect();
    hebeHervor(ziel);
  });
  beobachter.observe(document.body, { childList: true, subtree: true });
  const uhr = setTimeout(() => beobachter.disconnect(), FRIST_MS);
  return () => {
    clearTimeout(uhr);
    beobachter.disconnect();
  };
}

/** Art der Nachricht, mit der die Katalog-Ansicht eingebettete Seiten springen lässt. */
export const SPRUNG_NACHRICHT = 'designkatalog:springe';

/**
 * Nimmt Sprünge aus der umgebenden Katalog-Ansicht an (nur von derselben Herkunft).
 * @returns {() => void} beendet das Zuhören
 */
export function empfangeSpruenge() {
  let abbrechen = () => {};
  /** @param {MessageEvent} e */
  const bei = (e) => {
    if (e.origin !== location.origin || e.data?.art !== SPRUNG_NACHRICHT || typeof e.data.kennung !== 'string') return;
    abbrechen();
    abbrechen = springeZu(e.data.kennung);
  };
  window.addEventListener('message', bei);
  return () => {
    abbrechen();
    window.removeEventListener('message', bei);
  };
}

/**
 * Lässt alle eingebetteten Seiten (iframes) dieser Seite zum Element springen.
 * @param {string} kennung
 */
export function springeInRahmen(kennung) {
  for (const rahmen of document.querySelectorAll('iframe')) {
    rahmen.contentWindow?.postMessage({ art: SPRUNG_NACHRICHT, kennung }, location.origin);
  }
}
