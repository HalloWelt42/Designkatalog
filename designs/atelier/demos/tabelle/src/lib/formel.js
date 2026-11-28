// Rechenwerk der Tabelle: Zelladressen, Eingaben deuten, Formeln auswerten.
// Formeln beginnen mit "=", Argumente trennt ";", Dezimalzeichen ist das Komma ("=B2*1,19").
// Funktionen: SUMME, MITTELWERT (auch MITTEL), MIN, MAX, ANZAHL, RUNDEN(Wert; Stellen).
// Bezüge "B2", Bereiche "B2:D9"; ein "$" vor Spalte oder Zeile hält den Bezug beim Kopieren fest.

export const FEHLER = { wert: '#WERT!', name: '#NAME?', bezug: '#BEZUG!', zirkel: '#ZIRKEL!', div: '#DIV/0!' };

/** Spaltenbuchstabe aus Index (0 -> A) */
export const spalte = (c) => String.fromCharCode(65 + c);
/** Index aus Spaltenbuchstabe (A -> 0) */
export const spaltenIndex = (s) => s.toUpperCase().charCodeAt(0) - 65;
/** Adresse aus Zeile und Spalte (0, 1 -> B1) */
export const adresse = (r, c) => `${spalte(c)}${r + 1}`;

/** "B12" -> { r: 11, c: 1 } oder null */
export function zelleAus(text) {
  const m = /^\$?([A-Za-z])\$?(\d{1,3})$/.exec(text.trim());
  if (!m) return null;
  return { r: Number(m[2]) - 1, c: spaltenIndex(m[1]) };
}

/** "B2:D9" oder "B2" -> Spanne { r0, c0, r1, c1 } oder null */
export function spanneAus(text) {
  const [a, b = a] = text.split(':');
  const p = zelleAus(a);
  const q = zelleAus(b);
  if (!p || !q) return null;
  return { r0: Math.min(p.r, q.r), c0: Math.min(p.c, q.c), r1: Math.max(p.r, q.r), c1: Math.max(p.c, q.c) };
}

/** Spanne als Text ("B2:D9", eine Zelle allein "B2") */
export function spanneText({ r0, c0, r1, c1 }) {
  const a = adresse(r0, c0);
  return r0 === r1 && c0 === c1 ? a : `${a}:${adresse(r1, c1)}`;
}

/** Deutsche Zahl aus Text ("1.234,5" oder "12,5 %"), sonst null */
export function zahlAus(text) {
  const t = text.trim().replace(/\s*€$/, '');
  const prozent = /%$/.test(t);
  const roh = t.replace(/%$/, '').trim();
  if (!/^[-+]?(\d{1,3}(\.\d{3})+|\d+)?(,\d+)?$/.test(roh) || !/\d/.test(roh)) return null;
  const n = Number(roh.replace(/\./g, '').replace(',', '.'));
  return prozent ? n / 100 : n;
}

/** Bezüge einer Formel um dz Zeilen und ds Spalten verschieben (Kopieren, Einfügen); "$" hält fest */
export function verschiebe(roh, dz, ds) {
  if (!roh.startsWith('=')) return roh;
  return roh.replace(/(?<![A-Za-z])(\$?)([A-Z])(\$?)(\d{1,3})(?![\d(A-Za-z])/g, (_, fs, s, fz, z) => {
    const c = fs ? spaltenIndex(s) : spaltenIndex(s) + ds;
    const r = fz ? Number(z) - 1 : Number(z) - 1 + dz;
    if (c < 0 || r < 0 || c > 25) return FEHLER.bezug;
    return `${fs}${spalte(c)}${fz}${r + 1}`;
  });
}

// ---------- Zerlegen ----------
const MUSTER = /\s*(?:(\d+(?:,\d+)?)|(\$?[A-Za-z]\$?\d{1,3}(?::\$?[A-Za-z]\$?\d{1,3})?)|([A-Za-zÄÖÜäöü]+)(?=\()|("[^"]*")|(<=|>=|<>|[-+*/^&();<>=%]))/y;

function zerlege(text) {
  const teile = [];
  MUSTER.lastIndex = 0;
  let i = 0;
  while (i < text.length) {
    if (/\s/.test(text[i])) {
      i++;
      continue;
    }
    MUSTER.lastIndex = i;
    const m = MUSTER.exec(text);
    if (!m) throw new Error(FEHLER.name);
    if (m[1]) teile.push({ art: 'zahl', wert: Number(m[1].replace(',', '.')) });
    else if (m[2]) teile.push({ art: 'bezug', wert: m[2].replace(/\$/g, '').toUpperCase() });
    else if (m[3]) teile.push({ art: 'name', wert: m[3].toUpperCase() });
    else if (m[4]) teile.push({ art: 'text', wert: m[4].slice(1, -1) });
    else teile.push({ art: 'zeichen', wert: m[5] });
    i = MUSTER.lastIndex;
  }
  return teile;
}

// ---------- Auswerten ----------
const FUNKTIONEN = {
  SUMME: (werte) => zahlen(werte).reduce((a, b) => a + b, 0),
  MITTELWERT: (werte) => {
    const z = zahlen(werte);
    if (!z.length) throw new Error(FEHLER.div);
    return z.reduce((a, b) => a + b, 0) / z.length;
  },
  MIN: (werte) => (zahlen(werte).length ? Math.min(...zahlen(werte)) : 0),
  MAX: (werte) => (zahlen(werte).length ? Math.max(...zahlen(werte)) : 0),
  ANZAHL: (werte) => zahlen(werte).length,
  RUNDEN: (werte) => {
    const [x, n = 0] = werte.flat();
    const f = 10 ** Number(n);
    return Math.round(Number(x) * f) / f;
  },
};
FUNKTIONEN.MITTEL = FUNKTIONEN.MITTELWERT;

/** Beschreibung der Funktionen für die Tafel "Funktionen" */
export const FUNKTIONSLISTE = [
  { name: 'SUMME', muster: 'SUMME(Bereich)', text: 'Zählt alle Zahlen im Bereich zusammen.' },
  { name: 'MITTELWERT', muster: 'MITTELWERT(Bereich)', text: 'Mittel aller Zahlen im Bereich; leere Zellen und Text zählen nicht mit.' },
  { name: 'MIN', muster: 'MIN(Bereich)', text: 'Kleinste Zahl im Bereich.' },
  { name: 'MAX', muster: 'MAX(Bereich)', text: 'Größte Zahl im Bereich.' },
  { name: 'ANZAHL', muster: 'ANZAHL(Bereich)', text: 'Wie viele Zellen im Bereich eine Zahl enthalten.' },
  { name: 'RUNDEN', muster: 'RUNDEN(Wert; Stellen)', text: 'Rundet auf die angegebene Zahl von Nachkommastellen.' },
];

const zahlen = (werte) => werte.flat(Infinity).filter((v) => typeof v === 'number' && Number.isFinite(v));

/**
 * Wertet eine Formel aus. wertVon(adresse) liefert den Wert einer Zelle (Zahl, Text, null oder wirft einen Fehler).
 * @param {string} formel ohne führendes "="
 * @param {(addr: string) => any} wertVon
 */
export function werte(formel, wertVon) {
  const teile = zerlege(formel);
  let i = 0;
  const sieh = () => teile[i];
  const nimm = (zeichen) => {
    const t = teile[i];
    if (!t || t.art !== 'zeichen' || t.wert !== zeichen) throw new Error(FEHLER.wert);
    i++;
  };
  const alsZahl = (v) => {
    if (v === null || v === '' || v === undefined) return 0;
    if (typeof v === 'number') return v;
    throw new Error(FEHLER.wert);
  };

  function vergleich() {
    let a = summe();
    while (sieh()?.art === 'zeichen' && ['=', '<', '>', '<=', '>=', '<>'].includes(sieh().wert)) {
      const op = teile[i++].wert;
      const b = summe();
      a = { '=': a === b, '<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b, '<>': a !== b }[op] ? 1 : 0;
    }
    return a;
  }
  function summe() {
    let a = produkt();
    while (sieh()?.art === 'zeichen' && ['+', '-', '&'].includes(sieh().wert)) {
      const op = teile[i++].wert;
      const b = produkt();
      a = op === '&' ? `${a ?? ''}${b ?? ''}` : op === '+' ? alsZahl(a) + alsZahl(b) : alsZahl(a) - alsZahl(b);
    }
    return a;
  }
  function produkt() {
    let a = potenz();
    while (sieh()?.art === 'zeichen' && ['*', '/'].includes(sieh().wert)) {
      const op = teile[i++].wert;
      const b = alsZahl(potenz());
      if (op === '/' && b === 0) throw new Error(FEHLER.div);
      a = op === '*' ? alsZahl(a) * b : alsZahl(a) / b;
    }
    return a;
  }
  function potenz() {
    const a = einzeln();
    if (sieh()?.art === 'zeichen' && sieh().wert === '^') {
      i++;
      return alsZahl(a) ** alsZahl(potenz());
    }
    return a;
  }
  function einzeln() {
    const t = sieh();
    if (!t) throw new Error(FEHLER.wert);
    if (t.art === 'zeichen' && (t.wert === '-' || t.wert === '+')) {
      i++;
      const v = alsZahl(einzeln());
      return t.wert === '-' ? -v : v;
    }
    let v = grund();
    if (sieh()?.art === 'zeichen' && sieh().wert === '%') {
      i++;
      v = alsZahl(v) / 100;
    }
    return v;
  }
  function grund() {
    const t = teile[i++];
    if (t.art === 'zahl' || t.art === 'text') return t.wert;
    if (t.art === 'bezug') {
      if (t.wert.includes(':')) throw new Error(FEHLER.wert);
      return wertVon(t.wert);
    }
    if (t.art === 'name') {
      const fn = FUNKTIONEN[t.wert];
      if (!fn) throw new Error(FEHLER.name);
      nimm('(');
      const args = [];
      if (!(sieh()?.art === 'zeichen' && sieh().wert === ')')) {
        args.push(argument());
        while (sieh()?.art === 'zeichen' && sieh().wert === ';') {
          i++;
          args.push(argument());
        }
      }
      nimm(')');
      return fn(args);
    }
    if (t.art === 'zeichen' && t.wert === '(') {
      const v = vergleich();
      nimm(')');
      return v;
    }
    throw new Error(FEHLER.wert);
  }
  function argument() {
    const t = sieh();
    if (t?.art === 'bezug' && t.wert.includes(':')) {
      i++;
      const s = spanneAus(t.wert);
      if (!s) throw new Error(FEHLER.bezug);
      const out = [];
      for (let r = s.r0; r <= s.r1; r++) for (let c = s.c0; c <= s.c1; c++) out.push(wertVon(adresse(r, c)));
      return out;
    }
    return vergleich();
  }

  const ergebnis = vergleich();
  if (i < teile.length) throw new Error(FEHLER.wert);
  return ergebnis;
}

/**
 * Rechnet alle Zellen eines Blatts. roh: { [adresse]: Eingabe }. Liefert { [adresse]: Wert } mit Zahl, Text oder
 * Fehlertext ({ fehler }). Zirkelbezüge werden erkannt.
 */
export function rechneBlatt(roh) {
  const fertig = new Map();
  const laeuft = new Set();
  const wertVon = (addr) => {
    if (fertig.has(addr)) {
      const v = fertig.get(addr);
      if (v && typeof v === 'object') throw new Error(v.fehler);
      return v;
    }
    if (laeuft.has(addr)) throw new Error(FEHLER.zirkel);
    const eingabe = roh[addr];
    let v = null;
    if (eingabe === undefined || eingabe === '') v = null;
    else if (eingabe.startsWith('=')) {
      laeuft.add(addr);
      try {
        v = werte(eingabe.slice(1), wertVon);
        if (typeof v === 'number' && !Number.isFinite(v)) v = { fehler: FEHLER.div };
      } catch (e) {
        v = { fehler: Object.values(FEHLER).includes(e.message) ? e.message : FEHLER.wert };
      }
      laeuft.delete(addr);
    } else {
      const z = zahlAus(eingabe);
      v = z === null ? eingabe : z;
    }
    fertig.set(addr, v);
    if (v && typeof v === 'object') throw new Error(v.fehler);
    return v;
  };
  const out = {};
  for (const addr of Object.keys(roh)) {
    try {
      out[addr] = wertVon(addr);
    } catch {
      out[addr] = fertig.get(addr) ?? { fehler: FEHLER.wert };
    }
  }
  return out;
}

/** Wert für die Anzeige nach Zahlformat: standard, zahl, waehrung, prozent; dez Nachkommastellen, tausender */
export function zeige(wert, format = {}) {
  if (wert === null || wert === undefined) return '';
  if (typeof wert === 'object') return wert.fehler;
  if (typeof wert !== 'number') return String(wert);
  const { art = 'standard', dez = 2, tausender = true } = format;
  const opt = (d) => ({ minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: tausender });
  if (art === 'zahl') return wert.toLocaleString('de-DE', opt(dez));
  if (art === 'waehrung') return `${wert.toLocaleString('de-DE', opt(dez))} €`;
  if (art === 'prozent') return `${(wert * 100).toLocaleString('de-DE', opt(dez))} %`;
  return wert.toLocaleString('de-DE', { maximumFractionDigits: 6, useGrouping: tausender });
}
