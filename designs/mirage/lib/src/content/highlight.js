// Kleiner Hervorheber für Codeblöcke im Farbschema der Vorlage (Vorgabe 1.2.3, Code).
// Zerlegt Text in Zeilen aus Stücken { type, text }; die Farben stehen als feste Klassen in TOKEN_CLASS.

export const TOKEN_CLASS = {
  plain: '',
  punct: 'text-code-punct',
  fn: 'text-code-fn',
  string: 'text-code-string',
  class: 'text-code-class',
  keyword: 'text-code-keyword',
  number: 'text-code-number',
  comment: 'text-code-comment',
  var: 'text-code-var',
};

const KEYWORDS = {
  js: 'import export from default const let var function return if else for of in while new class extends await async try catch finally throw typeof instanceof this null undefined true false switch case break continue',
  css: 'important',
  bash: 'if then else fi for do done in case esac export sudo',
  json: 'true false null',
  html: '',
};

const SOURCE = {
  comment: { js: String.raw`\/\/[^\n]*|\/\*[\s\S]*?\*\/`, css: String.raw`\/\*[\s\S]*?\*\/`, bash: String.raw`#[^\n]*`, json: '', html: String.raw`<!--[\s\S]*?-->` },
  string: String.raw`"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + '`(?:\\\\.|[^`\\\\])*`',
  number: String.raw`\b\d+(?:\.\d+)?(?:px|rem|em|%|s|ms)?\b`,
  var: { js: String.raw`(?<=<\/?)[a-zA-Z][\w-]*`, css: String.raw`--[\w-]+|\$[\w-]+`, bash: String.raw`\$\{?[\w]+\}?`, json: String.raw`"[^"\n]*"(?=\s*:)`, html: String.raw`(?<=<\/?)[a-zA-Z][\w-]*` },
  command: { bash: String.raw`^[ \t]*[\w./-]+`, css: String.raw`[.#]?[a-zA-Z][\w-]*(?=[^{}\n]*\{)` },
  fn: String.raw`\b[A-Za-z_$][\w$]*(?=\s*\()`,
  cls: { js: String.raw`\b[A-Z][\w$]*\b` },
  attr: { html: String.raw`\b[a-zA-Z-:@]+(?==)`, js: String.raw`\b[a-zA-Z-:]+(?==["{])` },
  punct: String.raw`[{}()[\];,.:=<>+\-*/!&|?%]+`,
};

function pick(entry, lang) {
  if (typeof entry === 'string') return entry;
  return entry[lang] ?? '';
}

function buildPattern(lang) {
  const kw = (KEYWORDS[lang] ?? '').trim();
  const parts = [
    ['comment', pick(SOURCE.comment, lang)],
    ['var', lang === 'json' ? pick(SOURCE.var, lang) : ''],
    ['string', SOURCE.string],
    ['class', pick(SOURCE.command, lang)],
    ['var', lang !== 'json' ? pick(SOURCE.var, lang) : ''],
    ['keyword', pick(SOURCE.attr, lang)],
    ['keyword', kw ? String.raw`\b(?:${kw.split(/\s+/).join('|')})\b` : ''],
    ['number', SOURCE.number],
    ['fn', SOURCE.fn],
    ['class', pick(SOURCE.cls, lang)],
    ['punct', SOURCE.punct],
  ].filter(([, src]) => src);
  return { types: parts.map(([type]) => type), regex: new RegExp(parts.map(([, src]) => `(${src})`).join('|'), 'gm') };
}

const cache = new Map();

/**
 * @param {string} code
 * @param {'js' | 'css' | 'bash' | 'json' | 'html' | 'text'} lang
 * @returns {Array<Array<{ type: keyof typeof TOKEN_CLASS, text: string }>>}
 */
export function highlight(code, lang = 'text') {
  const tokens = [];
  if (!(lang in KEYWORDS)) {
    tokens.push({ type: 'plain', text: code });
  } else {
    if (!cache.has(lang)) cache.set(lang, buildPattern(lang));
    const { types, regex } = cache.get(lang);
    regex.lastIndex = 0;
    let last = 0;
    for (const m of code.matchAll(regex)) {
      if (m.index > last) tokens.push({ type: 'plain', text: code.slice(last, m.index) });
      const group = m.slice(1).findIndex((g) => g !== undefined);
      tokens.push({ type: types[group], text: m[0] });
      last = m.index + m[0].length;
    }
    if (last < code.length) tokens.push({ type: 'plain', text: code.slice(last) });
  }
  // In Zeilen teilen (mehrzeilige Kommentare und Zeichenketten laufen über Zeilen)
  const lines = [[]];
  for (const token of tokens) {
    const pieces = token.text.split('\n');
    pieces.forEach((piece, i) => {
      if (i > 0) lines.push([]);
      if (piece) lines[lines.length - 1].push({ type: token.type, text: piece });
    });
  }
  return lines;
}
