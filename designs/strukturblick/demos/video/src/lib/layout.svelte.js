// Rahmen der Seite: ab 48rem (gemessen an der Schriftgröße der Seite, damit große Schrift früher zur
// Telefonform wechselt) steht die Schale mit Leiste, darunter die Telefonform mit Kopf und unterer Leiste.
const WIDE_REM = 48;

function measure() {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return window.innerWidth >= WIDE_REM * rem;
}

let wide = $state(measure());

export const layout = {
  get wide() {
    return wide;
  },
  /** Knopfgröße: am Telefon lg (44 px Tippfläche), sonst md */
  get size() {
    return wide ? 'md' : 'lg';
  },
  /** knappe Knöpfe (Zeilen, Karten): am Telefon ebenfalls lg */
  get small() {
    return wide ? 'sm' : 'lg';
  },
};

/** Breite und Schriftgröße beobachten; gibt die Aufräumfunktion zurück. */
export function watchLayout() {
  const update = () => (wide = measure());
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
  window.addEventListener('resize', update);
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', update);
  };
}
