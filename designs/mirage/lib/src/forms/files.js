// Hilfen für mirage/file-input: Größe lesbar machen, Dateityp gegen accept prüfen.

const UNITS = ['Byte', 'KB', 'MB', 'GB'];

/** @param {number} bytes */
export function formatBytes(bytes) {
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < UNITS.length - 1) {
    size /= 1024;
    unit += 1;
  }
  const digits = unit === 0 || size >= 10 ? 0 : 1;
  return `${size.toLocaleString('de-DE', { maximumFractionDigits: digits })} ${UNITS[unit]}`;
}

/**
 * Prüft eine Datei gegen eine accept-Angabe wie ".pdf,image/*".
 * @param {File} file
 * @param {string | undefined} accept
 */
export function acceptsFile(file, accept) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
}
