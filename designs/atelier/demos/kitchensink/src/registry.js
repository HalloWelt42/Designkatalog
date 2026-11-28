// Verzeichnis und Angaben des Designs, eine Quelle für Leiste, Navigation und Musterblöcke.
import { registry } from '@designkatalog/atelier/registry';
import design from '../../../design.json';

export { registry, design };

export const byId = new Map(registry.elements.map((el) => [el.id, el]));

/** Anker im Dokument für eine Kennung, z. B. atelier/button -> el-atelier-button */
export const anchorFor = (id) => `el-${id.replace('/', '-')}`;

export const designVersion = `v${design.version}-${design.id}`;
