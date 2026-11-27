// Auflösen von Werten, die je Umbruchpunkt verschieden sein dürfen:
//   cols={3}                         überall 3
//   cols={{ base: 1, md: 2, lg: 3 }} je Umbruchpunkt
const ORDER = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];

/** @param {number | string | Record<string, number | string> | undefined} value @param {Record<string, Record<string|number, string>>} table */
export function responsive(value, table) {
  if (value === undefined || value === null) return [];
  const map = typeof value === 'object' ? value : { base: value };
  return ORDER.filter((bp) => map[bp] !== undefined).map((bp) => {
    const cls = table[bp]?.[map[bp]];
    if (!cls) throw new Error(`Wert ${map[bp]} für ${bp} nicht vorgesehen`);
    return cls;
  });
}
