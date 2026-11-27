// Tastatur für Auswahlgruppen (Reiter, Segmentwahl, Themen-Umschalter):
// Pfeile wandern zur nächsten wählbaren Option (zyklisch), Pos1 und Ende springen an die Ränder.

/**
 * @param {KeyboardEvent} event
 * @param {number} index aktuelle Position
 * @param {number} count Anzahl der Optionen
 * @param {(i: number) => boolean} [isDisabled]
 * @returns {number} neue Position oder -1, wenn die Taste nicht dazugehört
 */
export function rovingIndex(event, index, count, isDisabled = () => false) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  let next = -1;
  if (step) {
    next = index;
    for (let i = 0; i < count; i++) {
      next = (next + step + count) % count;
      if (!isDisabled(next)) break;
    }
  } else if (event.key === 'Home') {
    next = [...Array(count).keys()].find((i) => !isDisabled(i)) ?? -1;
  } else if (event.key === 'End') {
    next = [...Array(count).keys()].reverse().find((i) => !isDisabled(i)) ?? -1;
  }
  if (next !== -1) event.preventDefault();
  return next;
}
