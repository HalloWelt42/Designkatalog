// Neutrale Beispielinhalte für die Themenseiten. Jedes Design nutzt dieselben Inhalte, damit Designs vergleichbar sind.
export { people, personById } from './people.js';
export { coverBackground, initials, seeded } from './cover.js';
export { blog } from './blog.js';
export { news } from './news.js';
export { gaming } from './gaming.js';
export { music, waveform, formatTime } from './music.js';
export { video } from './video.js';
export { social } from './social.js';
export { mission, formatMet } from './mission.js';
export { BILDER, bild, bildUrl, bildFuer, titelbild } from './bilder.js';
export { TOENE, tonUrl, tonFuer, stelleImTon } from './ton.js';

/** Deutsches Datum: 2026-11-21 -> 21.11.2026 */
export const formatDate = (iso) => iso.split('-').reverse().join('.');
