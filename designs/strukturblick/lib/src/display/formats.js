// Formate der Dokumente: Name der Formatmarke und Symbol (Vorgabe 6). Eine Stelle für alle Bauteile.
export const FORMATS = {
  json: { label: 'JSON', icon: 'file-code' },
  ndjson: { label: 'NDJSON', icon: 'file-lines' },
  yaml: { label: 'YAML', icon: 'file-lines' },
  csv: { label: 'CSV', icon: 'table' },
  tsv: { label: 'TSV', icon: 'table' },
  xml: { label: 'XML', icon: 'code' },
  schema: { label: 'Schema', icon: 'file-shield' },
};
export const FORMAT_IDS = Object.keys(FORMATS);
