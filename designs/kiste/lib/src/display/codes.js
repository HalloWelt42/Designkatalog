// Zeichnungen für das Etikett (B21, C24): Strichcode EAN-13 nach Norm (Prüfziffer, Zeichensätze L, G, R) und ein
// QR-Bild als Zeichnung. Das QR-Bild folgt dem Aufbau eines QR-Codes der Größe 25 x 25 (drei Suchmuster, Taktlinien,
// Ausrichtungsmuster) und füllt den Datenbereich aus dem Inhalt fest und wiederholbar; es ist eine Abbildung für die
// Oberfläche, keine lesbare Kodierung. Die App liefert das echte Bild über das Snippet qr des Etiketts.

const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
const R = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
const PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];

/** Prüfziffer einer zwölfstelligen EAN */
export function eanCheckDigit(twelve) {
  const sum = [...twelve].reduce((acc, d, i) => acc + Number(d) * (i % 2 ? 3 : 1), 0);
  return String((10 - (sum % 10)) % 10);
}

/** EAN-13 als Folge von 95 Modulen ('1' Strich, '0' Lücke); fehlt die Prüfziffer, wird sie ergänzt */
export function ean13Modules(code) {
  const digits = String(code).replace(/\D/g, '');
  const full = digits.length === 12 ? digits + eanCheckDigit(digits) : digits.padStart(13, '0').slice(0, 13);
  const parity = PARITY[Number(full[0])];
  let bits = '101';
  for (let i = 1; i <= 6; i++) bits += (parity[i - 1] === 'L' ? L : G)[Number(full[i])];
  bits += '01010';
  for (let i = 7; i <= 12; i++) bits += R[Number(full[i])];
  bits += '101';
  return { full, bits };
}

/** Rechtecke der Striche, zusammengefasst je Lauf; Schutzstriche (Anfang, Mitte, Ende) länger */
export function ean13Bars(code) {
  const { full, bits } = ean13Modules(code);
  const guard = (i) => i < 3 || (i >= 45 && i < 50) || i >= 92;
  const bars = [];
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] !== '1') continue;
    let j = i;
    while (j + 1 < bits.length && bits[j + 1] === '1' && guard(j + 1) === guard(i)) j++;
    bars.push({ x: i, width: j - i + 1, long: guard(i) });
    i = j;
  }
  return { full, bars };
}

function hash(text) {
  let h = 2166136261;
  for (const c of String(text)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
}

/** QR-Bild als Zeichnung: Liste der dunklen Module eines 25 x 25 Rasters */
export function qrModules(content, size = 25) {
  const grid = Array.from({ length: size }, () => Array(size).fill(null));
  const finder = (r0, c0) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[rr][cc] = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (edge || core);
      }
  };
  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }
  const a = size - 7;
  for (let r = -2; r <= 2; r++)
    for (let c = -2; c <= 2; c++) grid[a + r][a + c] = Math.max(Math.abs(r), Math.abs(c)) !== 1;
  const next = hash(content);
  const cells = [];
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === null) grid[r][c] = next() < 0.48;
      if (grid[r][c]) cells.push({ r, c });
    }
  return { size, cells };
}
