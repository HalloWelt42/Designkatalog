// Hervorhebung für Codeblock und Code-Editor: zerlegt eine Zeile in Stücke mit Klasse aus den Editor-Marken
// (--at-ed-*). Nur Anzeige: der Text wird nie als HTML eingesetzt. Sprachen json, js, css, sh; sonst schlicht.

/** Klassen je Art (ganze Zeichenketten, damit Tailwind sie findet) */
export const SYNTAX = {
  schluessel: 'text-at-ed-schluessel',
  zeichenkette: 'text-at-ed-zeichenkette',
  zahl: 'text-at-ed-zahl',
  kommentar: 'text-at-ed-kommentar italic',
  funktion: 'text-at-ed-funktion',
  typ: 'text-at-ed-typ',
};

const KEYWORDS = new Set(['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'import', 'export', 'from', 'default', 'new', 'await', 'async', 'true', 'false', 'null', 'undefined', 'echo', 'cd']);

const RULES = {
  json: /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|\b(true|false|null)\b/g,
  js: /(\/\/.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`)|(-?\b\d+(?:\.\d+)?)|\b([A-Za-z_$][\w$]*)(?=\s*\()|\b([a-z]+)\b|\b([A-Z][\w$]*)\b/g,
  css: /(\/\*.*?\*\/)|([.#]?[a-z-]+)(?=\s*\{)|(-?\d+(?:\.\d+)?(?:px|rem|em|%|s|ms)?)|(--[a-z0-9-]+)|\b([a-z-]+)(?=\()/g,
  sh: /(#.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\s--?[a-z-]+)|^(\s*[a-z]+)/g,
};

/** @returns {{ text: string, cls: string }[]} */
export function tokens(line, lang) {
  const rule = RULES[lang];
  if (!rule) return [{ text: line, cls: '' }];
  const out = [];
  let last = 0;
  rule.lastIndex = 0;
  for (const m of line.matchAll(rule)) {
    if (m.index > last) out.push({ text: line.slice(last, m.index), cls: '' });
    let cls = '';
    if (lang === 'json') cls = m[1] ? (m[2] ? SYNTAX.typ : SYNTAX.zeichenkette) : m[3] ? SYNTAX.zahl : SYNTAX.schluessel;
    else if (lang === 'js') cls = m[1] ? SYNTAX.kommentar : m[2] ? SYNTAX.zeichenkette : m[3] ? SYNTAX.zahl : m[4] ? (KEYWORDS.has(m[4]) ? SYNTAX.schluessel : SYNTAX.funktion) : m[5] ? (KEYWORDS.has(m[5]) ? SYNTAX.schluessel : '') : SYNTAX.typ;
    else if (lang === 'css') cls = m[1] ? SYNTAX.kommentar : m[2] ? SYNTAX.funktion : m[3] ? SYNTAX.zahl : m[4] ? SYNTAX.typ : SYNTAX.schluessel;
    else if (lang === 'sh') cls = m[1] ? SYNTAX.kommentar : m[2] ? SYNTAX.zeichenkette : m[3] ? SYNTAX.typ : SYNTAX.schluessel;
    out.push({ text: m[0], cls });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ text: line.slice(last), cls: '' });
  return out;
}
