// Syntaxfarben für Codeblock, Codezeilen, Editor, Vergleich und Abfragekonsole (Vorgabe C2, D2, E2).
// Eine Stelle für alle: tokenize(sprache, zeile) zerlegt eine Zeile in Teile mit Art, SYNTAX ordnet jeder Art
// ihre Klassen zu. Sprachen: yaml, json, jq, sql, jsonpath, suche, code (Programmcode), text.

/** Klassen je Art. Ganze Zeichenketten, damit Tailwind sie findet. */
export const SYNTAX = {
  plain: '',
  key: 'text-sb-typ-schluessel font-semibold',
  punct: 'text-sb-text-3',
  string: 'text-sb-typ-text',
  number: 'text-sb-typ-zahl',
  bool: 'text-sb-typ-bool',
  null: 'text-sb-typ-null italic',
  comment: 'text-sb-text-3 italic',
  anchor: 'text-sb-typ-liste font-semibold',
  alias: 'text-sb-typ-liste',
  field: 'text-sb-typ-objekt',
  fn: 'text-sb-typ-liste font-semibold',
  keyword: 'text-sb-typ-bool font-semibold',
  op: 'text-sb-zweit font-semibold',
  bracket: 'text-sb-text-3',
  // Programmcode (E2): Schlüsselwörter, Typen, Variablen, Funktionen, Kommentare
  'code-keyword': 'text-sb-typ-liste font-semibold',
  'code-type': 'text-sb-typ-objekt',
  'code-var': 'text-sb-typ-bool',
  'code-fn': 'text-sb-typ-zahl',
  'code-comment': 'text-sb-typ-null italic',
};

/** @typedef {{ t: string, k: keyof typeof SYNTAX }} Token */

const NUMBER = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/;

/** Wert in YAML: Zahl, Wahrheitswert, Null, Anker, Verweis oder Text */
function yamlValue(text) {
  /** @type {Token[]} */
  const out = [];
  const comment = text.match(/\s+#.*$/);
  const body = comment ? text.slice(0, comment.index) : text;
  const trimmed = body.trim();
  const lead = body.slice(0, body.length - body.trimStart().length);
  if (lead) out.push({ t: lead, k: 'plain' });
  if (trimmed) {
    let k = 'string';
    if (trimmed.startsWith('&')) k = 'anchor';
    else if (trimmed.startsWith('*')) k = 'alias';
    else if (NUMBER.test(trimmed)) k = 'number';
    else if (/^(true|false|ja|nein)$/i.test(trimmed)) k = 'bool';
    else if (/^(null|~)$/.test(trimmed)) k = 'null';
    out.push({ t: trimmed, k: /** @type {Token['k']} */ (k) });
    const tail = body.slice(lead.length + trimmed.length);
    if (tail) out.push({ t: tail, k: 'plain' });
  }
  if (comment) out.push({ t: comment[0], k: 'comment' });
  return out;
}

/** @param {string} line @returns {Token[]} */
function yaml(line) {
  /** @type {Token[]} */
  const out = [];
  let rest = line;
  const indent = rest.match(/^\s*/)[0];
  if (indent) out.push({ t: indent, k: 'plain' });
  rest = rest.slice(indent.length);
  if (rest.startsWith('#')) return [...out, { t: rest, k: 'comment' }];
  const dash = rest.match(/^-\s+/);
  if (dash) {
    out.push({ t: '-', k: 'punct' }, { t: dash[0].slice(1), k: 'plain' });
    rest = rest.slice(dash[0].length);
  }
  const key = rest.match(/^([^\s:#][^:#]*?|<<)(:)(?=\s|$)/);
  if (key) {
    out.push({ t: key[1], k: 'key' }, { t: ':', k: 'punct' });
    rest = rest.slice(key[0].length);
  }
  return [...out, ...yamlValue(rest)];
}

/** @param {string} line @returns {Token[]} */
function json(line) {
  /** @type {Token[]} */
  const out = [];
  const re = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false)\b|\b(null)\b|([{}[\],:])|(\s+)|([^\s"{}[\],:]+)/g;
  for (const m of line.matchAll(re)) {
    if (m[1] && m[2]) out.push({ t: m[1], k: 'key' }, { t: m[2], k: 'punct' });
    else if (m[1]) out.push({ t: m[1], k: 'string' });
    else if (m[3]) out.push({ t: m[3], k: 'number' });
    else if (m[4]) out.push({ t: m[4], k: 'bool' });
    else if (m[5]) out.push({ t: m[5], k: 'null' });
    else if (m[6]) out.push({ t: m[6], k: 'punct' });
    else out.push({ t: m[0], k: 'plain' });
  }
  return out;
}

const JQ_WORDS = new Set(['not', 'and', 'or', 'if', 'then', 'else', 'end', 'as', 'reduce', 'foreach']);

/** jq und JSONPath: Felder, Funktionen, Wörter, Operatoren, Klammern, Werte */
function jq(line) {
  /** @type {Token[]} */
  const out = [];
  const re = /("(?:[^"\\]|\\.)*")|(\$?\.\.?[A-Za-z_][\w]*|\$|@)|([A-Za-z_][\w]*)(?=\s*\()|([A-Za-z_][\w]*)(?=\s*:)|([A-Za-z_][\w]*)|(-?\d+(?:\.\d+)?)|(\[\]|\|=|==|!=|<=|>=|\/\/|[|=<>+\-*?,])|([()[\]{}])|(\s+)|(.)/g;
  for (const m of line.matchAll(re)) {
    if (m[1]) out.push({ t: m[1], k: 'string' });
    else if (m[2]) out.push({ t: m[2], k: 'field' });
    else if (m[3]) out.push({ t: m[3], k: 'fn' });
    else if (m[4]) out.push({ t: m[4], k: 'key' });
    else if (m[5]) out.push({ t: m[5], k: JQ_WORDS.has(m[5]) ? 'keyword' : /^(true|false)$/.test(m[5]) ? 'bool' : m[5] === 'null' ? 'null' : 'plain' });
    else if (m[6]) out.push({ t: m[6], k: 'number' });
    else if (m[7]) out.push({ t: m[7], k: 'op' });
    else if (m[8]) out.push({ t: m[8], k: 'bracket' });
    else out.push({ t: m[0], k: 'plain' });
  }
  return out;
}

const SQL_WORDS = new Set(
  'select from where group by order having limit offset as and or not in is null like join left right inner on distinct asc desc case when then else end with union all'.split(' '),
);

function sql(line) {
  /** @type {Token[]} */
  const out = [];
  const re = /('(?:[^'\\]|\\.)*')|(--.*$)|([A-Za-z_][\w]*)(?=\s*\()|([A-Za-z_][\w.]*)|(-?\d+(?:\.\d+)?)|(<>|!=|<=|>=|[=<>*+\-,;])|([()])|(\s+)|(.)/g;
  for (const m of line.matchAll(re)) {
    if (m[1]) out.push({ t: m[1], k: 'string' });
    else if (m[2]) out.push({ t: m[2], k: 'comment' });
    else if (m[3]) out.push({ t: m[3], k: 'fn' });
    else if (m[4]) out.push({ t: m[4], k: SQL_WORDS.has(m[4].toLowerCase()) ? 'keyword' : 'field' });
    else if (m[5]) out.push({ t: m[5], k: 'number' });
    else if (m[6]) out.push({ t: m[6], k: 'op' });
    else if (m[7]) out.push({ t: m[7], k: 'bracket' });
    else out.push({ t: m[0], k: 'plain' });
  }
  return out;
}

const CODE_WORDS = new Set(
  'export interface type class function return const let var public private readonly def import from new if else for while namespace extends implements null true false self this'.split(' '),
);

/** Programmcode (Code erzeugen): Schlüsselwörter, Typen (groß geschrieben), Variablen ($ oder @), Funktionen */
function code(line) {
  /** @type {Token[]} */
  const out = [];
  const re = /(\/\/.*$|#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\$[A-Za-z_]\w*)|([A-Za-z_]\w*)(?=\s*\()|([A-Z]\w*)|([A-Za-z_]\w*)|(-?\d+(?:\.\d+)?)|([{}()[\]<>;:,=|?])|(\s+)|(.)/g;
  for (const m of line.matchAll(re)) {
    if (m[1]) out.push({ t: m[1], k: 'code-comment' });
    else if (m[2]) out.push({ t: m[2], k: 'string' });
    else if (m[3]) out.push({ t: m[3], k: 'code-var' });
    else if (m[4]) out.push({ t: m[4], k: CODE_WORDS.has(m[4]) ? 'code-keyword' : 'code-fn' });
    else if (m[5]) out.push({ t: m[5], k: 'code-type' });
    else if (m[6]) out.push({ t: m[6], k: CODE_WORDS.has(m[6]) ? 'code-keyword' : /^(string|number|boolean|int|float|str|bool)$/.test(m[6]) ? 'code-type' : 'plain' });
    else if (m[7]) out.push({ t: m[7], k: 'number' });
    else if (m[8]) out.push({ t: m[8], k: 'punct' });
    else out.push({ t: m[0], k: 'plain' });
  }
  return out;
}

const TOKENIZERS = { yaml, json, jq, jsonpath: jq, sql, code };

/**
 * Zeile in gefärbte Teile zerlegen. Unbekannte Sprache (text, suche) bleibt ungefärbt.
 * @param {string} lang
 * @param {string} line
 * @returns {Token[]}
 */
export function tokenize(lang, line) {
  const fn = TOKENIZERS[lang];
  return fn ? fn(line) : [{ t: line, k: 'plain' }];
}

/** Sprachen mit Syntaxfarben */
export const SYNTAX_LANGS = Object.keys(TOKENIZERS);
