// Titelbilder ohne Bilddateien: geschichtete CSS-Verläufe, aus einer Kennung und den Farben eines Designs
// immer gleich erzeugt. So bleibt jede Demo frei von Fotos und passt farblich zum Design.

/** Kleiner, fester Zufall aus einer Zeichenkette (gleiche Kennung, gleiches Bild). */
export function seeded(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const MOTIFS = ['orbs', 'rays', 'grid', 'waves', 'rings'];

/**
 * @param {string} seed Kennung des Inhalts
 * @param {string[]} palette mindestens drei Farben des Designs (Grund, Akzent 1, Akzent 2, ...)
 * @returns {string} Wert für style="background: ..."
 */
export function coverBackground(seed, palette) {
  const rnd = seeded(seed);
  const pick = () => palette[Math.floor(rnd() * palette.length)];
  const base = palette[0];
  const a = pick();
  const b = pick();
  const angle = Math.floor(rnd() * 360);
  const x = Math.floor(rnd() * 100);
  const y = Math.floor(rnd() * 100);
  const motif = MOTIFS[Math.floor(rnd() * MOTIFS.length)];
  const layers = [];
  if (motif === 'orbs') {
    layers.push(`radial-gradient(circle at ${x}% ${y}%, ${a} 0 18%, transparent 19%)`);
    layers.push(`radial-gradient(circle at ${100 - x}% ${100 - y}%, ${b} 0 28%, transparent 29%)`);
  } else if (motif === 'rays') {
    layers.push(`repeating-conic-gradient(from ${angle}deg at ${x}% 110%, ${a} 0 6deg, transparent 6deg 18deg)`);
  } else if (motif === 'grid') {
    layers.push(`linear-gradient(${a}55 1px, transparent 1px) 0 0 / 24px 24px`);
    layers.push(`linear-gradient(90deg, ${a}55 1px, transparent 1px) 0 0 / 24px 24px`);
  } else if (motif === 'waves') {
    layers.push(`repeating-radial-gradient(circle at ${x}% 120%, ${a} 0 10px, transparent 10px 26px)`);
  } else {
    layers.push(`repeating-radial-gradient(circle at ${x}% ${y}%, transparent 0 14px, ${b}88 14px 16px)`);
  }
  layers.push(`linear-gradient(${angle}deg, ${base}, ${b})`);
  return layers.join(', ');
}

/** Zwei Buchstaben für Avatare und Platzhalter. */
export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
