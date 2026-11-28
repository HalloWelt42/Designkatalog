// Hilfen rund um den Text im Code-Editor. Springen, Markieren und die Lage der Schreibmarke bietet das Bauteil
// atelier/code-editor selbst (select, gotoLine, selection).

/** Anfang einer Zeile (ab 1) im Text */
export function zeilenAnfang(text, zeile) {
  let pos = 0;
  for (let i = 1; i < zeile; i++) {
    const n = text.indexOf('\n', pos);
    if (n === -1) return text.length;
    pos = n + 1;
  }
  return pos;
}
