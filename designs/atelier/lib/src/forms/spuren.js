// Farbige Spuren der Schieber (A5, bejs:10-16): feste Bildfarben der Quelle, in beiden Themen gleich (7.11).
// Sättigung läuft zur Vordergrundfarbe; eigene Spuren übergibt der Aufrufer als CSS-Verlauf.
export const SPUREN = {
  farbton: 'linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)',
  saettigung: 'linear-gradient(90deg, #808080, var(--at-vordergrund))',
  waerme: 'linear-gradient(90deg, #3b7bff, #d8d8d8, #ffb020)',
  toenung: 'linear-gradient(90deg, #2fbf4a, #d8d8d8, #d63cc4)',
  helligkeit: 'linear-gradient(90deg, #000, #fff)',
};
