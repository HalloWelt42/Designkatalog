// Bildlauf der Seite sperren, solange ein Dialog oder eine Schublade offen ist (Vorgabe 1.1).
// Auf Geräten mit feinem Zeiger rückt der Inhalt um die gemessene Breite der Bildlaufleiste ein,
// damit nichts springt. Mehrere offene Überlagerungen zählen mit.

let locks = 0;
let saved = { overflow: '', paddingRight: '' };

export function lockScroll() {
  if (typeof document === 'undefined') return;
  locks += 1;
  if (locks > 1) return;
  const html = document.documentElement;
  saved = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
  const scrollbar = window.innerWidth - html.clientWidth;
  html.style.overflow = 'hidden';
  if (scrollbar > 0 && window.matchMedia('(pointer: fine)').matches) html.style.paddingRight = `${scrollbar}px`;
}

export function unlockScroll() {
  if (typeof document === 'undefined' || locks === 0) return;
  locks -= 1;
  if (locks > 0) return;
  const html = document.documentElement;
  html.style.overflow = saved.overflow;
  html.style.paddingRight = saved.paddingRight;
}
