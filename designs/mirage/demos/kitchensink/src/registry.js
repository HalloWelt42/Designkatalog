// Verzeichnis und Angaben des Designs, eine Quelle für Leiste, Navigation und Musterblöcke.
import registry from '@designkatalog/mirage/elements.json';
import design from '../../../design.json';

export { registry, design };

export const byId = new Map(registry.elements.map((el) => [el.id, el]));

/** Anker im Dokument für eine Kennung, z. B. mirage/button-primary -> el-mirage-button-primary */
export const anchorFor = (id) => `el-${id.replace('/', '-')}`;

export const designVersion = `v${design.version}-${design.id}`;
